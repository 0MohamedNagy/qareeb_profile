// Data client for project requests. Plain fetch to the "project-request" Edge Function (no SDK).
export const PROJECT_TYPES = ['mobile', 'web', 'dashboard', 'saas', 'system', 'idea', 'other']

export const REQUEST_TIMEOUT_MS = 15000

// Messages from docs/team/12-copy.md, section 7: one per field.
export const ERRORS = {
  name: 'اكتب اسمك من حرفين لـ80 حرف.',
  phone: 'اكتب رقم موبايل مصري صحيح، أو رقم دولي يبدأ بـ +.',
  email: 'اكتب بريد إلكتروني صحيح.',
  type: 'اختار نوع المشروع.',
  business: 'خلّيها 80 حرف بالكتير.',
  details: 'اكتب التفاصيل من 10 لـ1500 حرف.',
  consent: 'لازم توافق عشان تبعت الطلب.',
}

// Same rules as the Edge Function and the database.
const EMAIL = /^[A-Za-z0-9_%+'-]+(\.[A-Za-z0-9_%+'-]+)*@([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/
// Egyptian mobile, or "+" and 8 to 15 digits. +20 is rewritten to the local form first.
const PHONE = /^(01[0125][0-9]{8}|\+(?!20)[1-9][0-9]{7,14})$/

const env = import.meta.env ?? {}
const DEFAULT_CONFIG = {
  url: env.VITE_SUPABASE_URL,
  key: env.VITE_SUPABASE_ANON_KEY,
}

const text = (value) => String(value ?? '').trim()
const line = (value) => String(value ?? '').replace(/\p{Cc}+/gu, ' ').trim()
const paragraphs = (value) =>
  String(value ?? '').replace(/\r\n?/g, '\n').replace(/(?![\n\t])\p{Cc}/gu, '').trim()
const length = (value) => [...value].length

// A secret / service_role key must never be used from the browser.
function isSecretKey(key) {
  if (key.startsWith('sb_secret_')) return true
  try {
    const payload = key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(payload)).role === 'service_role'
  } catch {
    return false
  }
}

export function isConfigured({ url, key } = DEFAULT_CONFIG) {
  return /^https?:\/\/\S+$/.test(text(url)) && text(key) !== '' && !isSecretKey(text(key))
}

// Spaces, dashes and direction marks that come along when a number is typed or pasted.
const range = (from, to = from) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCharCode(from + i)).join('')
const PHONE_NOISE = new RegExp(
  `[\\s${range(0x2010, 0x2014)}${range(0x2212)}${range(0x061c)}${range(0x200e, 0x200f)}${range(0x202a, 0x202e)}${range(0x2066, 0x2069)}-]`,
  'g')

// Arabic digits to Latin; spaces, dashes and direction marks removed; +20 / 0020 / 20 to 0.
export function normalizePhone(value) {
  return String(value ?? '')
    .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660)
    .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x06f0)
    .replace(PHONE_NOISE, '')
    .replace(/^(\+20|0020|20)/, '0')
}

// Returns { field: message } in form order; an empty object means valid.
export function validate(values) {
  const errors = {}
  const name = line(values.name)
  const details = paragraphs(values.details)

  if (length(name) < 2 || length(name) > 80) errors.name = ERRORS.name
  if (!PHONE.test(normalizePhone(values.phone))) errors.phone = ERRORS.phone
  const email = text(values.email)
  if (email.length > 254 || email.indexOf('@') > 64 || !EMAIL.test(email)) errors.email = ERRORS.email
  if (!PROJECT_TYPES.includes(values.type)) errors.type = ERRORS.type
  if (length(line(values.business)) > 80) errors.business = ERRORS.business
  if (length(details) < 10 || length(details) > 1500) errors.details = ERRORS.details
  if (values.consent !== true) errors.consent = ERRORS.consent
  return errors
}

function serverInvalid(field) {
  if (!Object.hasOwn(ERRORS, field)) return { status: 'server' }
  return { status: 'invalid', errors: { [field]: ERRORS[field] } }
}

/**
 * values: { name, phone, email, type, business, details, consent, website }
 * `business` is optional. `website` is the hidden honeypot field and must stay empty.
 * Resolves (never rejects) to one of:
 *   { status: 'success', ticketNumber, email, emailSent }
 *       emailSent is true only when the confirmation was accepted by the mail provider.
 *   { status: 'invalid', errors: { field: message } }
 *   { status: 'duplicate' | 'rate_limited' | 'network' | 'server' | 'not_configured' }
 */
export async function submitProjectRequest(values, {
  config = DEFAULT_CONFIG,
  timeoutMs = REQUEST_TIMEOUT_MS,
} = {}) {
  if (!isConfigured(config)) return { status: 'not_configured' }

  const errors = validate(values)
  if (Object.keys(errors).length) return { status: 'invalid', errors }

  const url = text(config.url).replace(/\/+$/, '')
  const key = text(config.key)
  const headers = { apikey: key, 'Content-Type': 'application/json' }
  // Legacy anon keys are JWTs and also go in Authorization; publishable keys do not.
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`

  const email = text(values.email)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    let response
    let raw
    try {
      response = await fetch(`${url}/functions/v1/project-request`, {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          name: line(values.name),
          phone: normalizePhone(values.phone),
          email,
          type: values.type,
          business: line(values.business),
          details: paragraphs(values.details),
          consent: values.consent,
          website: String(values.website ?? ''),
        }),
      })
      raw = await response.text()
    } catch {
      return { status: 'network' } // offline, DNS, CORS or timeout
    }

    let body
    try {
      body = JSON.parse(raw)
    } catch {
      body = null
    }
    // 429 can also come from the platform, with a body of its own.
    if (response.status === 429 || body?.status === 'rate_limited') return { status: 'rate_limited' }
    if (body?.status === 'duplicate') return { status: 'duplicate' }
    if (body?.status === 'invalid') return serverInvalid(body.field)
    if (response.ok && body?.status === 'ok' && typeof body.ticket_number === 'string' && body.ticket_number) {
      return {
        status: 'success',
        ticketNumber: body.ticket_number,
        email,
        emailSent: body.email_sent === true,
      }
    }
    return { status: 'server' }
  } finally {
    clearTimeout(timer)
  }
}
