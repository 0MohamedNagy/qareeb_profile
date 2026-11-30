// Portfolio CMS client: plain fetch to Supabase (REST, Auth, Storage). No SDK.
// API and data shapes: docs/team/13-cms.md. Nothing here throws or rejects.
import * as portfolio from '../content/portfolio.js'

export const SESSION_KEY = 'portfolio-cms-session'
export const MEDIA_BUCKET = 'media'
export const MAX_MEDIA_BYTES = 5 * 1024 * 1024
const MEDIA_EXTENSIONS = {
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif',
}
export const MEDIA_TYPES = Object.keys(MEDIA_EXTENSIONS)
export const MAX_DATA_BYTES = 100000
export const REQUEST_TIMEOUT_MS = 15000
export const PUBLIC_TIMEOUT_MS = 8000
export const UPLOAD_TIMEOUT_MS = 60000
const REFRESH_MARGIN_MS = 60000
export const TICKET_STATUSES = ['new', 'read', 'closed']
export const TICKETS_LIMIT = 200

const env = import.meta.env ?? {}
export const DEFAULT_CONFIG = { url: env.VITE_SUPABASE_URL, key: env.VITE_SUPABASE_ANON_KEY }

const text = (value) => String(value ?? '').trim()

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

export const baseUrl = (config) => text(config.url).replace(/\/+$/, '')

// `token` is the signed-in user's access token. Without it the request is anonymous;
// legacy anon keys are JWTs and also go in Authorization, publishable keys do not.
export function apiHeaders(config, token) {
  const key = text(config.key)
  const bearer = token || (key.startsWith('eyJ') ? key : '')
  return bearer ? { apikey: key, Authorization: `Bearer ${bearer}` } : { apikey: key }
}

// Resolves to { ok, status, body } or null when the request did not complete.
export async function send(fetchImpl, url, init, timeoutMs) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await (fetchImpl ?? globalThis.fetch)(url, { ...init, signal: controller.signal })
    const raw = await response.text()
    let body
    try {
      body = raw ? JSON.parse(raw) : null
    } catch {
      body = undefined // not JSON
    }
    return { ok: response.ok, status: response.status, body }
  } catch {
    return null // offline, DNS, CORS or timeout
  } finally {
    clearTimeout(timer)
  }
}

// ---------------------------------------------------------------- content merge

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const UNSAFE = new Set(['__proto__', 'constructor', 'prototype'])
const kind = (value) => (Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value)

function clone(value) {
  if (Array.isArray(value)) return value.map(clone)
  if (!isObject(value)) return value
  return Object.fromEntries(Object.entries(value).filter(([k]) => !UNSAFE.has(k)).map(([k, v]) => [k, clone(v)]))
}

// Shapes a list item like `shape`; anything missing becomes empty, never another entry's text.
// A function in a shape handles an item with several forms and returns undefined to drop it.
function fit(shape, value) {
  if (typeof shape === 'function') return shape(value)
  if (Array.isArray(shape)) {
    if (!Array.isArray(value)) return []
    if (shape.length === 0) return clone(value)
    const [item] = shape
    const usable = typeof item === 'function' ? value : value.filter((v) => kind(v) === kind(item))
    return usable.map((v) => fit(item, v)).filter((v) => v !== undefined)
  }
  if (isObject(shape)) {
    const source = isObject(value) ? value : {}
    const result = clone(source)
    for (const key of Object.keys(shape)) result[key] = fit(shape[key], source[key])
    return result
  }
  if (typeof value === typeof shape) return value
  return typeof shape === 'string' ? '' : typeof shape === 'number' ? 0 : false
}

// Remote value over default. A value of the wrong type is ignored; lists replace the default list.
function merge(fallback, value) {
  if (value === undefined || value === null) return clone(fallback)
  if (fallback === undefined) return clone(value)
  if (kind(fallback) !== kind(value)) return clone(fallback)
  if (Array.isArray(fallback)) return fit(fallback, value)
  if (!isObject(fallback)) return value
  const keys = new Set([...Object.keys(fallback), ...Object.keys(value)])
  return Object.fromEntries([...keys].filter((k) => !UNSAFE.has(k)).map((k) => [
    k,
    merge(Object.hasOwn(fallback, k) ? fallback[k] : undefined, Object.hasOwn(value, k) ? value[k] : undefined),
  ]))
}

const DEFAULTS = Object.fromEntries(Object.entries(portfolio).filter(([, v]) => v !== null && typeof v === 'object'))

/** Keys that saveSection accepts: every object or list exported by portfolio.js, except projects. */
export const SECTION_KEYS = Object.keys(DEFAULTS).filter((key) => key !== 'projects')

const PROJECT_TEXT = { title: '', category: '', role: '', summary: '', features: [''] }
const PROJECT_SHAPE = {
  ar: PROJECT_TEXT, en: PROJECT_TEXT, stack: [''], icon: '', cover: '', links: [{ label: '', url: '' }],
  slug: '', concept: false, accent: '', demo: '', screens: [''], embed: '',
}

// A skill is a plain name or { name, icon }.
const skillItem = (value) => {
  if (typeof value === 'string') return value
  return isObject(value) ? fit({ name: '', icon: '' }, value) : undefined
}
const STUDY_TEXT = { degree: '', school: '', years: '', note: '' }
const SECTION_SHAPES = {
  stats: [{ value: '', ar: '', en: '' }],
  skills: [{ group: { ar: '', en: '' }, items: [skillItem] }],
  education: [{ example: false, ar: STUDY_TEXT, en: STUDY_TEXT }],
}

/**
 * sections: { key: data }. projects: rows { id, data } already in display order.
 * No project rows keeps the default projects.
 */
export function mergeContent(sections = {}, projects = [], defaults = DEFAULTS) {
  const content = {}
  for (const key of Object.keys(defaults)) {
    const saved = key !== 'projects' && Object.hasOwn(sections, key) ? sections[key] : undefined
    content[key] = Object.hasOwn(SECTION_SHAPES, key) && Array.isArray(saved)
      ? fit(SECTION_SHAPES[key], saved)
      : merge(defaults[key], saved)
  }
  const rows = projects.filter((row) => isObject(row) && isObject(row.data))
  if (rows.length) content.projects = rows.map((row) => ({ ...fit(PROJECT_SHAPE, row.data), id: row.id }))
  return content
}

const PUBLISHED_QUERY = 'projects?select=id,data&published=eq.true&order=position.asc,created_at.asc,id.asc'

/**
 * Content for the public site: the portfolio.js exports with saved content on top.
 * Always anonymous (never uses the admin session, so drafts cannot appear).
 * Any failure silently falls back to the defaults for the part that failed.
 */
export async function loadContent({
  config = DEFAULT_CONFIG, timeoutMs = PUBLIC_TIMEOUT_MS, fetch: fetchImpl, defaults = DEFAULTS,
} = {}) {
  try {
    if (!isConfigured(config)) return mergeContent({}, [], defaults)
    const get = async (query) => {
      const reply = await send(fetchImpl, `${baseUrl(config)}/rest/v1/${query}`,
        { headers: apiHeaders(config) }, timeoutMs)
      return reply?.ok && Array.isArray(reply.body) ? reply.body : []
    }
    const [rows, projects] = await Promise.all([get('site_content?select=key,data'), get(PUBLISHED_QUERY)])
    const sections = Object.fromEntries(rows.filter(isObject).map((row) => [row.key, row.data]))
    return mergeContent(sections, projects, defaults)
  } catch {
    return mergeContent({}, [], defaults)
  }
}

// ---------------------------------------------------------------- admin

const ok = (data) => ({ status: 'ok', data })
const fail = (status) => ({ status })
const invalid = (field, code) => ({ status: 'invalid', errors: { [field]: code } })

function failure(reply) {
  if (!reply) return fail('network')
  const body = isObject(reply.body) ? reply.body : {}
  const code = String(body.code ?? '')
  // Storage often answers HTTP 400 and puts the real status in the body.
  const status = Number(body.statusCode) || reply.status
  if (['PGRST205', 'PGRST202', '42P01'].includes(code) || /bucket not found/i.test(body.message ?? '')) {
    return fail('not_set_up')
  }
  if (status === 401) return fail('unauthenticated')
  if (status === 403 || code === '42501') return fail('forbidden')
  if (status === 409 || code === '23505') return fail('duplicate')
  if (status === 429) return fail('rate_limited')
  if (status === 413) return invalid('file', 'size')
  if (status === 415) return invalid('file', 'type')
  if (['23514', '22023', '22P02'].includes(code)) return invalid('data', 'rejected')
  return fail('server')
}

const isExpired = (reply) => reply !== null && (reply.status === 401
  || Number(reply.body?.statusCode) === 401 || /jwt expired|"exp" claim/i.test(reply.body?.message ?? ''))

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function dataError(data) {
  try {
    return new TextEncoder().encode(JSON.stringify(data)).length > MAX_DATA_BYTES ? 'size' : null
  } catch {
    return 'type'
  }
}

function projectErrors(fields) {
  const errors = {}
  if ('data' in fields) {
    const error = isObject(fields.data) ? dataError(fields.data) : 'type'
    if (error) errors.data = error
  }
  if ('published' in fields && typeof fields.published !== 'boolean') errors.published = 'type'
  if ('position' in fields && !(Number.isInteger(fields.position) && fields.position >= 0 && fields.position < 2 ** 31)) {
    errors.position = 'type'
  }
  return errors
}

const toProject = (row) => ({
  id: row.id, position: row.position, published: row.published, data: row.data,
  createdAt: row.created_at, updatedAt: row.updated_at,
})

const toTicket = (row) => ({
  number: row.number, ticket: row.ticket, name: row.name, email: row.email, topic: row.topic,
  message: row.message, lang: row.lang, status: row.status, createdAt: row.created_at,
})

const isTicketNumber = (value) => Number.isSafeInteger(value) && value > 0

function randomId() {
  // randomUUID exists only on https and localhost; getRandomValues works everywhere.
  return globalThis.crypto.randomUUID?.()
    ?? Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('')
}

function browserStorage() {
  try {
    return globalThis.sessionStorage ?? null
  } catch {
    return null // blocked by the browser: the session then lives in memory only
  }
}

export function createCms({
  config = DEFAULT_CONFIG, storage = browserStorage(), timeoutMs = REQUEST_TIMEOUT_MS,
  fetch: fetchImpl, now = Date.now,
} = {}) {
  const listeners = new Set()
  let session = readStored()
  let refreshing = null

  function readStored() {
    try {
      const value = JSON.parse(storage?.getItem(SESSION_KEY) ?? 'null')
      return value?.accessToken && value.refreshToken ? value : null
    } catch {
      return null
    }
  }

  const publicSession = () => (session
    ? { userId: session.userId, email: session.email, expiresAt: session.expiresAt }
    : null)

  function setSession(next) {
    session = next
    try {
      if (next) storage?.setItem(SESSION_KEY, JSON.stringify(next))
      else storage?.removeItem(SESSION_KEY)
    } catch {
      // quota or privacy mode: memory still holds it
    }
    for (const listener of listeners) {
      try {
        listener(publicSession())
      } catch {
        // a broken listener must not break the request
      }
    }
  }

  function fromTokens(body) {
    if (!body?.access_token || !body.refresh_token) return null
    return {
      accessToken: body.access_token,
      refreshToken: body.refresh_token,
      expiresAt: body.expires_at ? body.expires_at * 1000 : now() + (body.expires_in ?? 3600) * 1000,
      userId: body.user?.id ?? null,
      email: body.user?.email ?? null,
    }
  }

  const authCall = (path, payload, token) => send(fetchImpl, `${baseUrl(config)}/auth/v1/${path}`, {
    method: 'POST',
    headers: { ...apiHeaders(config, token), 'Content-Type': 'application/json' },
    body: payload ? JSON.stringify(payload) : undefined,
  }, timeoutMs)

  // One refresh at a time: Supabase rotates the refresh token on every use.
  function refresh() {
    if (refreshing) return refreshing
    const used = session
    if (!used) return Promise.resolve(fail('unauthenticated'))
    const run = (async () => {
      const reply = await authCall('token?grant_type=refresh_token', { refresh_token: used.refreshToken })
      // Signed out or signed in again while waiting: this answer is stale.
      if (session !== used) return session ? ok(publicSession()) : fail('unauthenticated')
      const next = reply?.ok ? fromTokens(reply.body) : null
      if (next) {
        setSession(next)
        return ok(publicSession())
      }
      if (reply && [400, 401, 403].includes(reply.status)) {
        setSession(null)
        return fail('unauthenticated')
      }
      return fail(!reply ? 'network' : reply.status === 429 ? 'rate_limited' : 'server')
    })()
    refreshing = run.finally(() => { refreshing = null })
    return refreshing
  }

  // Authenticated request. Returns { reply } or { error }.
  async function call(path, { method = 'GET', headers, body, timeout = timeoutMs } = {}) {
    if (!isConfigured(config)) return { error: fail('not_configured') }
    if (!session) return { error: fail('unauthenticated') }
    if (session.expiresAt - now() < REFRESH_MARGIN_MS) {
      const result = await refresh()
      // A token that has not expired yet is still usable if the refresh only failed to connect.
      if (result.status !== 'ok' && !(session && session.expiresAt > now())) return { error: result }
    }
    for (let attempt = 0; ; attempt += 1) {
      if (!session) return { error: fail('unauthenticated') }
      const token = session.accessToken
      const reply = await send(fetchImpl, `${baseUrl(config)}${path}`,
        { method, headers: { ...apiHeaders(config, token), ...headers }, body }, timeout)
      if (!isExpired(reply)) return reply?.ok ? { reply } : { error: failure(reply) }
      if (attempt > 0) {
        setSession(null)
        return { error: fail('unauthenticated') }
      }
      if (session?.accessToken === token) {
        const result = await refresh()
        if (result.status !== 'ok') return { error: result }
      }
    }
  }

  // Request whose successful answer must be a list of rows.
  async function rows(path, { method, payload, prefer } = {}) {
    const headers = {}
    if (payload !== undefined) headers['Content-Type'] = 'application/json'
    if (prefer) headers.Prefer = prefer
    const { reply, error } = await call(`/rest/v1/${path}`, {
      method, headers, body: payload === undefined ? undefined : JSON.stringify(payload),
    })
    if (error) return { error }
    return Array.isArray(reply.body) ? { list: reply.body } : { error: fail('server') }
  }

  async function signIn(email, password) {
    if (!isConfigured(config)) return fail('not_configured')
    const errors = {}
    if (!text(email)) errors.email = 'required'
    if (!password) errors.password = 'required'
    if (Object.keys(errors).length) return { status: 'invalid', errors }
    const reply = await authCall('token?grant_type=password', { email: text(email), password: String(password) })
    if (!reply) return fail('network')
    if (reply.ok) {
      const next = fromTokens(reply.body)
      if (!next) return fail('server')
      setSession(next)
      return ok(publicSession())
    }
    if (reply.status === 429) return fail('rate_limited')
    const reason = `${reply.body?.error_code ?? ''} ${reply.body?.error ?? ''} ${reply.body?.error_description ?? ''}`
    if (/email.not.confirmed/i.test(reason)) return fail('email_not_confirmed')
    if (/invalid_credentials|invalid_grant/.test(reason)) return fail('invalid_credentials')
    return fail('server')
  }

  // Always signs out locally. 'network' / 'server' mean the server session may still be alive.
  async function signOut() {
    const old = session
    setSession(null)
    if (!old || !isConfigured(config)) return ok(null)
    let token = old.accessToken
    if (old.expiresAt <= now()) {
      const renewed = await authCall('token?grant_type=refresh_token', { refresh_token: old.refreshToken })
      if (!renewed) return fail('network')
      if (!renewed.ok) return [400, 401, 403].includes(renewed.status) ? ok(null) : fail('server')
      token = renewed.body?.access_token
    }
    const reply = await authCall('logout?scope=local', undefined, token)
    if (!reply) return fail('network')
    return reply.ok || [401, 403, 404].includes(reply.status) ? ok(null) : fail('server')
  }

  async function isAdmin() {
    const { reply, error } = await call('/rest/v1/rpc/is_admin', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
    })
    if (error) return error
    return typeof reply.body === 'boolean' ? ok(reply.body) : fail('server')
  }

  // Row level security turns a refused update or delete into "no rows": find out which it was.
  async function noRows() {
    const admin = await isAdmin()
    if (admin.status !== 'ok') return admin
    return fail(admin.data ? 'not_found' : 'forbidden')
  }

  async function getAll() {
    // Checked first: a non-admin would otherwise silently get only the public rows.
    const admin = await isAdmin()
    if (admin.status !== 'ok') return admin
    if (!admin.data) return fail('forbidden')
    const [saved, projects] = await Promise.all([
      rows('site_content?select=key,data,updated_at'),
      rows('projects?select=*&order=position.asc,created_at.asc,id.asc'),
    ])
    if (saved.error || projects.error) return saved.error ?? projects.error
    const sections = Object.fromEntries(saved.list.map((row) => [row.key, row.data]))
    const content = mergeContent(sections)
    delete content.projects
    return ok({
      content,
      sections,
      updatedAt: Object.fromEntries(saved.list.map((row) => [row.key, row.updated_at])),
      projects: projects.list.map(toProject),
    })
  }

  async function saveSection(key, data) {
    if (!isConfigured(config)) return fail('not_configured')
    if (!SECTION_KEYS.includes(key)) return invalid('key', 'unknown')
    const error = kind(data) === kind(DEFAULTS[key]) ? dataError(data) : 'type'
    if (error) return invalid('data', error)
    const result = await rows('site_content?on_conflict=key', {
      method: 'POST', payload: { key, data }, prefer: 'resolution=merge-duplicates,return=representation',
    })
    if (result.error) return result.error
    const row = result.list[0]
    return row ? ok({ key: row.key, data: row.data, updatedAt: row.updated_at }) : fail('server')
  }

  async function createProject({ data = {}, published = false, position } = {}) {
    if (!isConfigured(config)) return fail('not_configured')
    const fields = { data, published, ...(position === undefined ? {} : { position }) }
    const errors = projectErrors(fields)
    if (Object.keys(errors).length) return { status: 'invalid', errors }
    if (position === undefined) {
      const last = await rows('projects?select=position&order=position.desc&limit=1')
      if (last.error) return last.error
      fields.position = last.list.length ? last.list[0].position + 1 : 0
    }
    const result = await rows('projects', { method: 'POST', payload: fields, prefer: 'return=representation' })
    if (result.error) return result.error
    return result.list[0] ? ok(toProject(result.list[0])) : fail('server')
  }

  // `data` replaces the whole stored object.
  async function updateProject(id, changes = {}) {
    if (!isConfigured(config)) return fail('not_configured')
    if (!UUID.test(id)) return invalid('id', 'format')
    const fields = Object.fromEntries(['data', 'published', 'position']
      .filter((k) => changes?.[k] !== undefined).map((k) => [k, changes[k]]))
    if (!Object.keys(fields).length) return invalid('data', 'required')
    const errors = projectErrors(fields)
    if (Object.keys(errors).length) return { status: 'invalid', errors }
    const result = await rows(`projects?id=eq.${id}`, {
      method: 'PATCH', payload: fields, prefer: 'return=representation',
    })
    if (result.error) return result.error
    return result.list[0] ? ok(toProject(result.list[0])) : noRows()
  }

  async function deleteProject(id) {
    if (!isConfigured(config)) return fail('not_configured')
    if (!UUID.test(id)) return invalid('id', 'format')
    const result = await rows(`projects?id=eq.${id}`, { method: 'DELETE', prefer: 'return=representation' })
    if (result.error) return result.error
    return result.list[0] ? ok({ id }) : noRows()
  }

  // ids: every project id, in the new order. 'invalid' usually means the list is out of date.
  async function reorderProjects(ids) {
    if (!isConfigured(config)) return fail('not_configured')
    if (!Array.isArray(ids) || !ids.every((id) => typeof id === 'string' && UUID.test(id))
      || new Set(ids).size !== ids.length) return invalid('ids', 'format')
    const { error } = await call('/rest/v1/rpc/reorder_projects', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids }),
    })
    if (!error) return ok(null)
    return error.status === 'invalid' ? invalid('ids', 'rejected') : error
  }

  // Contact tickets (visitors create them through src/lib/tickets.js). Newest first.
  // One page of TICKETS_LIMIT; offset skips the newer ones already loaded.
  async function listTickets(offset = 0) {
    const skip = Number.isSafeInteger(offset) && offset > 0 ? `&offset=${offset}` : ''
    const result = await rows(`contact_tickets?select=*&order=created_at.desc,number.desc&limit=${TICKETS_LIMIT}${skip}`)
    return result.error ?? ok(result.list.map(toTicket))
  }

  async function setTicketStatus(number, status) {
    if (!isConfigured(config)) return fail('not_configured')
    if (!isTicketNumber(number)) return invalid('number', 'format')
    if (!TICKET_STATUSES.includes(status)) return invalid('status', 'unknown')
    const result = await rows(`contact_tickets?number=eq.${number}`, {
      method: 'PATCH', payload: { status }, prefer: 'return=representation',
    })
    if (result.error) return result.error
    return result.list[0] ? ok(toTicket(result.list[0])) : noRows()
  }

  async function deleteTicket(number) {
    if (!isConfigured(config)) return fail('not_configured')
    if (!isTicketNumber(number)) return invalid('number', 'format')
    const result = await rows(`contact_tickets?number=eq.${number}`, { method: 'DELETE', prefer: 'return=representation' })
    if (result.error) return result.error
    return result.list[0] ? ok({ number }) : noRows()
  }

  // file: a File or Blob. Every upload gets a new name, so public URLs can be cached for long.
  async function uploadMedia(file) {
    if (!isConfigured(config)) return fail('not_configured')
    if (!file || typeof file.size !== 'number' || file.size === 0) return invalid('file', 'required')
    if (!Object.hasOwn(MEDIA_EXTENSIONS, file.type)) return invalid('file', 'type')
    if (file.size > MAX_MEDIA_BYTES) return invalid('file', 'size')
    const path = `${randomId()}.${MEDIA_EXTENSIONS[file.type]}`
    const { error } = await call(`/storage/v1/object/${MEDIA_BUCKET}/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': file.type, 'cache-control': 'max-age=31536000', 'x-upsert': 'false' },
      body: file,
      timeout: UPLOAD_TIMEOUT_MS,
    })
    if (error) return error
    return ok({ path, url: `${baseUrl(config)}/storage/v1/object/public/${MEDIA_BUCKET}/${path}` })
  }

  return {
    signIn,
    signOut,
    refreshSession: async () => (isConfigured(config) ? refresh() : fail('not_configured')),
    getSession: publicSession,
    onAuthChange(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    isAdmin,
    getAll,
    saveSection,
    createProject,
    updateProject,
    deleteProject,
    reorderProjects,
    uploadMedia,
    listTickets,
    setTicketStatus,
    deleteTicket,
  }
}

/** The instance the dashboard uses. */
export const cms = createCms()
export const {
  signIn, signOut, refreshSession, getSession, onAuthChange, isAdmin, getAll, saveSection,
  createProject, updateProject, deleteProject, reorderProjects, uploadMedia,
  listTickets, setTicketStatus, deleteTicket,
} = cms
