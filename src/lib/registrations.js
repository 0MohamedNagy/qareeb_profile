// Data client for provider registrations. Plain fetch to Supabase REST (no SDK).
export const CATEGORY_KEYS = [
  'health', 'food', 'maintenance', 'transport',
  'marketplace', 'venues', 'agriculture', 'other',
]

export const REQUEST_TIMEOUT_MS = 15000

// Messages from docs/team/01-product.md.
export const ERRORS = {
  name: 'اكتب اسمك أو اسم النشاط (من حرفين لـ80 حرف).',
  phone: 'اكتب رقم موبايل مصري صحيح من 11 رقم.',
  category: 'اختار المجال.',
  area: 'اكتب مكان شغلك (من حرفين لـ80 حرف).',
  detailsRequired: 'اكتب بتقدّم إيه.',
  detailsLength: 'خلّي الوصف 300 حرف بالكتير.',
  consent: 'لازم توافق علشان نستلم بياناتك.',
}

const env = import.meta.env ?? {}
const DEFAULT_CONFIG = {
  url: env.VITE_SUPABASE_URL,
  key: env.VITE_SUPABASE_ANON_KEY,
}

const text = (value) => String(value ?? '').trim()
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

export function normalizePhone(value) {
  return String(value ?? '')
    .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660)
    .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x06f0)
    .replace(/[\s\-‐‑‒–—−]/g, '')
    .replace(/^(\+20|0020|20)/, '0')
}

// Returns { field: message } in form order; an empty object means valid.
export function validate(values) {
  const errors = {}
  const name = text(values.name)
  const area = text(values.area)
  const details = text(values.details)

  if (length(name) < 2 || length(name) > 80) errors.name = ERRORS.name
  if (!/^01[0125][0-9]{8}$/.test(normalizePhone(values.phone))) errors.phone = ERRORS.phone
  if (!CATEGORY_KEYS.includes(values.category)) errors.category = ERRORS.category
  if (length(area) < 2 || length(area) > 80) errors.area = ERRORS.area
  if (length(details) > 300) errors.details = ERRORS.detailsLength
  else if (values.category === 'other' && length(details) < 2) errors.details = ERRORS.detailsRequired
  if (values.consent !== true) errors.consent = ERRORS.consent
  return errors
}

function serverInvalid(field, values) {
  if (!['name', 'phone', 'category', 'area', 'details', 'consent'].includes(field)) {
    return { status: 'server' }
  }
  const message = field === 'details'
    ? ERRORS[length(text(values.details)) > 300 ? 'detailsLength' : 'detailsRequired']
    : ERRORS[field]
  return { status: 'invalid', errors: { [field]: message } }
}

/**
 * values: { name, phone, category, area, details, consent, website }
 * `website` is the hidden honeypot field and must stay empty.
 * Resolves (never rejects) to { status }, where status is one of
 * 'success' | 'invalid' (with errors) | 'duplicate' | 'network' | 'server' | 'not_configured'.
 */
export async function submitRegistration(values, {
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

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    let response
    let raw
    try {
      response = await fetch(`${url}/rest/v1/rpc/register_provider`, {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          p_name: text(values.name),
          p_phone: normalizePhone(values.phone),
          p_category: values.category,
          p_area: text(values.area),
          p_details: text(values.details),
          p_consent: values.consent,
          p_website: String(values.website ?? ''),
        }),
      })
      raw = await response.text()
    } catch {
      return { status: 'network' } // offline, DNS, CORS or timeout
    }

    if (!response.ok) return { status: 'server' }
    let body
    try {
      body = JSON.parse(raw)
    } catch {
      return { status: 'server' }
    }
    if (body?.status === 'ok') return { status: 'success' }
    if (body?.status === 'duplicate') return { status: 'duplicate' }
    if (body?.status === 'invalid') return serverInvalid(body.field, values)
    return { status: 'server' } // rate_limited, rejected, or unknown
  } finally {
    clearTimeout(timer)
  }
}
