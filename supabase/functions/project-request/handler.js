// POST handler for project requests: validate, store the ticket, then send the two emails.
// Plain Web APIs only, so it runs in Supabase (Deno) and in tests (Node).
//
// Not a mail relay: the caller cannot choose any sender, subject or body. Mail goes only to
// TEAM_EMAIL and to the address of a ticket that was just stored, within the database caps.
import { TYPE_LABELS, confirmationEmail, teamEmail } from './emails.js'

const DEFAULT_ORIGIN = 'https://qareeb-profile.vercel.app'
const RESEND_URL = 'https://api.resend.com/emails'
const MAX_BODY = 16000 // room for 1500 characters of details even when JSON-escaped
// Together below the browser client's 15 second timeout.
const TIMEOUTS = { db: 6000, mail: 5000, record: 2000, retryDelay: 600 }

const EMAIL = /^[A-Za-z0-9_%+'-]+(\.[A-Za-z0-9_%+'-]+)*@([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/
const isEmail = (value) => value.length <= 254 && value.indexOf('@') <= 64 && EMAIL.test(value)
const length = (value) => [...value].length

// Spaces, dashes and direction marks that come along when a number is typed or pasted.
const range = (from, to = from) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCharCode(from + i)).join('')
const PHONE_NOISE = new RegExp(
  `[\\s${range(0x2010, 0x2014)}${range(0x2212)}${range(0x061c)}${range(0x200e, 0x200f)}${range(0x202a, 0x202e)}${range(0x2066, 0x2069)}-]`,
  'g')

// Same rules as src/lib/requests.js and public.submit_project_request().
function normalizePhone(value) {
  return value
    .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660)
    .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x06f0)
    .replace(PHONE_NOISE, '')
    .replace(/^(\+20|0020|20)/, '0')
}

// Egyptian mobile, or "+" and 8 to 15 digits. +20 was already rewritten to the local form.
const PHONE = /^(01[0125][0-9]{8}|\+(?!20)[1-9][0-9]{7,14})$/

// Returns { values } or { field } naming the first invalid field.
function parse(body) {
  const string = (key) => (typeof body[key] === 'string' ? body[key].toWellFormed() : '')
  const line = (key) => string(key).replace(/\p{Cc}+/gu, ' ').trim()
  const values = {
    name: line('name'),
    phone: normalizePhone(string('phone')),
    email: string('email').trim(),
    type: string('type'),
    business: line('business'),
    details: string('details').replace(/\r\n?/g, '\n').replace(/(?![\n\t])\p{Cc}/gu, '').trim(),
    consent: body.consent === true,
    website: body.website ? '1' : '',
  }
  const checks = {
    name: length(values.name) >= 2 && length(values.name) <= 80,
    phone: PHONE.test(values.phone),
    email: isEmail(values.email),
    type: Object.hasOwn(TYPE_LABELS, values.type),
    // Optional, but a value of the wrong kind is refused rather than silently dropped.
    business: (body.business == null || typeof body.business === 'string') && length(values.business) <= 80,
    details: length(values.details) >= 10 && length(values.details) <= 1500,
    consent: values.consent,
  }
  const field = Object.keys(checks).find((key) => !checks[key])
  return field ? { field } : { values }
}

// IPv4 as is; IPv6 cut to its /64 (one subscriber holds the whole block). Anything else: null.
export function addressBucket(raw) {
  const ip = String(raw ?? '').trim().toLowerCase()
  const v4 = (s) => /^(\d{1,3}\.){3}\d{1,3}$/.test(s) && s.split('.').every((n) => Number(n) <= 255)
  if (v4(ip)) return ip
  const mapped = ip.startsWith('::ffff:') ? ip.slice(7) : ''
  if (v4(mapped)) return mapped
  if (!ip.includes(':') || !/^[0-9a-f:]+$/.test(ip)) return null
  const halves = ip.split('::')
  if (halves.length > 2) return null
  const [head, tail] = halves.map((half) => (half ? half.split(':') : []))
  const missing = 8 - head.length - (tail?.length ?? 0)
  if (tail === undefined ? missing !== 0 : missing < 1) return null
  const groups = [...head, ...Array(tail === undefined ? 0 : missing).fill('0'), ...(tail ?? [])]
  if (!groups.every((g) => /^[0-9a-f]{1,4}$/.test(g))) return null
  return `${groups.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(':')}::/64`
}

async function hmac(secret, message) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(message)))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function serviceKey(env) {
  try {
    const key = JSON.parse(env('SUPABASE_SECRET_KEYS') ?? '').default
    if (key) return key
  } catch {
    // Older projects only provide the legacy variable.
  }
  return env('SUPABASE_SERVICE_ROLE_KEY') ?? ''
}

export function createHandler({ env, fetch = globalThis.fetch, log = console.error, timeouts = {} }) {
  const limits = { ...TIMEOUTS, ...timeouts }

  async function rpc(name, args, timeout) {
    const key = serviceKey(env)
    const headers = { apikey: key, 'Content-Type': 'application/json' }
    // Legacy keys are JWTs and also go in Authorization; sb_secret_ keys do not.
    if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`
    const response = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/${name}`, {
      method: 'POST', headers, body: JSON.stringify(args), signal: AbortSignal.timeout(timeout),
    })
    if (!response.ok) {
      await response.body?.cancel()
      throw new Error(`database HTTP ${response.status}`)
    }
    const text = await response.text()
    return text ? JSON.parse(text) : null
  }

  // Resolves to null on success or to a short reason without personal data. Never throws.
  async function send(message, idempotencyKey) {
    const apiKey = env('RESEND_API_KEY')
    const from = env('MAIL_FROM')
    if (!apiKey || !from) return 'mail not configured'
    const signal = AbortSignal.timeout(limits.mail)
    let reason = 'unknown'
    for (let attempt = 0; attempt < 2; attempt += 1) {
      if (attempt) await new Promise((resolve) => setTimeout(resolve, limits.retryDelay))
      try {
        const response = await fetch(RESEND_URL, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'Idempotency-Key': idempotencyKey,
          },
          body: JSON.stringify({ from, ...message }),
          signal,
        })
        await response.body?.cancel()
        if (response.ok) return null
        reason = `mail HTTP ${response.status}`
        if (response.status !== 429 && response.status < 500) break
      } catch {
        reason = 'mail network or timeout'
        if (signal.aborted) break
      }
    }
    return reason
  }

  async function sendBoth(ticket) {
    const team = String(env('TEAM_EMAIL') ?? '').split(',').map((s) => s.trim()).filter(Boolean)
    const replyTo = String(env('CONFIRMATION_REPLY_TO') ?? '').trim()

    const toTeam = async () => {
      if (!ticket.send_team) return 'hourly cap'
      if (!team.length) return 'TEAM_EMAIL not set'
      return send(
        { to: team, reply_to: ticket.email, ...teamEmail(ticket) },
        `team/${ticket.ticket_number}`)
    }
    const toApplicant = async () => {
      if (!ticket.send_confirmation) return 'cap'
      return send(
        {
          to: [ticket.email],
          ...(replyTo ? { reply_to: replyTo } : {}),
          ...confirmationEmail(ticket),
        },
        `confirm/${ticket.ticket_number}`)
    }
    const guard = (task) => task().catch(() => 'mail failed')
    const [teamError, confirmationError] = await Promise.all([guard(toTeam), guard(toApplicant)])

    const error = [teamError && `team: ${teamError}`, confirmationError && `confirmation: ${confirmationError}`]
      .filter(Boolean).join('; ') || null
    if (error) log(`project-request: ${ticket.ticket_number} ${error}`)
    try {
      await rpc('record_project_request_mail', {
        p_ticket_number: ticket.ticket_number,
        p_team_sent: !teamError,
        p_confirmation_sent: !confirmationError,
        p_error: error,
      }, limits.record)
    } catch {
      log(`project-request: ${ticket.ticket_number} could not record mail result`)
    }
    return !confirmationError
  }

  return async function handle(request) {
    const origin = request.headers.get('origin')
    const allowed = (env('ALLOWED_ORIGINS') || DEFAULT_ORIGIN)
      .split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean)
    const originOk = origin === null || allowed.includes(origin)
    const cors = {
      Vary: 'Origin',
      ...(origin !== null && originOk
        ? {
            'Access-Control-Allow-Origin': origin,
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
            'Access-Control-Max-Age': '86400',
          }
        : {}),
    }
    const reply = (code, body) =>
      new Response(JSON.stringify(body), {
        status: code,
        headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      })

    if (!originOk) return reply(403, { status: 'forbidden' })
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
    if (request.method !== 'POST') return reply(405, { status: 'method_not_allowed' })
    if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) {
      return reply(415, { status: 'bad_request' })
    }

    let body
    try {
      if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) {
        return reply(413, { status: 'bad_request' })
      }
      const raw = await request.text()
      if (raw.length > MAX_BODY) return reply(413, { status: 'bad_request' })
      body = JSON.parse(raw)
    } catch {
      return reply(400, { status: 'bad_request' })
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return reply(400, { status: 'bad_request' })
    }

    const { values, field } = parse(body)
    if (field) return reply(422, { status: 'invalid', field })

    // IP_HASH_SECRET is optional: without it the service key, which only this function holds, keys the hash.
    const secret = env('IP_HASH_SECRET') || serviceKey(env)
    if (!env('SUPABASE_URL') || !serviceKey(env)) {
      log('project-request: Supabase variables are missing')
      return reply(500, { status: 'server' })
    }

    // cf-connecting-ip is set by the platform's edge. x-forwarded-for starts with whatever the
    // caller sent, so it is never read.
    const bucket = addressBucket(request.headers.get('cf-connecting-ip'))
    if (!bucket) log('project-request: no cf-connecting-ip, per-address limit skipped')

    let ticket
    try {
      ticket = await rpc('submit_project_request', {
        p_name: values.name,
        p_phone: values.phone,
        p_email: values.email,
        p_type: values.type,
        p_business: values.business,
        p_details: values.details,
        p_consent: values.consent,
        p_website: values.website,
        p_ip_hash: bucket ? await hmac(secret, bucket) : null,
      }, limits.db)
    } catch (error) {
      log(`project-request: could not store ticket (${error.name === 'Error' ? error.message : error.name})`)
      return reply(500, { status: 'server' })
    }

    if (ticket?.status === 'rate_limited') return reply(429, { status: 'rate_limited' })
    if (ticket?.status === 'duplicate') return reply(409, { status: 'duplicate' })
    if (ticket?.status === 'invalid') return reply(422, { status: 'invalid', field: ticket.field })
    if (ticket?.status === 'rejected') return reply(400, { status: 'rejected' })
    if (ticket?.status !== 'ok') return reply(500, { status: 'server' })

    // The ticket is stored. Nothing below may turn this into a failure.
    let emailSent = false
    try {
      emailSent = await sendBoth(ticket)
    } catch {
      log(`project-request: ${ticket.ticket_number} mail step failed`)
    }
    return reply(200, { status: 'ok', ticket_number: ticket.ticket_number, email_sent: emailSent })
  }
}
