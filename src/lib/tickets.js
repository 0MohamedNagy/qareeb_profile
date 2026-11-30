// Contact form client: calls public.submit_ticket (see docs/team/13-cms.md). Like cms.js, plain
// fetch with a timeout, always anonymous, and nothing here throws or rejects.
import { apiHeaders, baseUrl, DEFAULT_CONFIG, isConfigured, REQUEST_TIMEOUT_MS, send } from './cms.js'

export const TOPICS = ['app', 'job', 'other']
export const LIMITS = { nameMin: 2, nameMax: 80, emailMax: 254, messageMin: 10, messageMax: 2000 }
// The same rule as the database.
const EMAIL = /^[a-z0-9_+'-]+(\.[a-z0-9_+'-]+)*@([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/
// Control characters other than tab and new line: invisible, and refused by the database.
// eslint-disable-next-line no-control-regex
const CONTROLS = /[\u0000-\u0008\u000B-\u001F\u007F]/g

/** The values as they are sent and counted. */
export function tidyTicket({ name = '', email = '', topic = '', message = '' } = {}) {
  return {
    name: name.replace(/\s+/g, ' ').replace(CONTROLS, '').trim(),
    email: email.trim().toLowerCase(),
    topic,
    message: message.replace(/\r\n?/g, '\n').replace(CONTROLS, '').trim(),
  }
}

/** Characters as the database counts them (an emoji is not two). */
export const length = (value) => [...value].length

/** { field: code } for tidied values, in the order of the form. Codes are keys of contact.form.errors. */
export function ticketErrors({ name, email, topic, message }) {
  const errors = {}
  if (!name) errors.name = 'nameRequired'
  else if (length(name) < LIMITS.nameMin) errors.name = 'nameShort'
  else if (length(name) > LIMITS.nameMax) errors.name = 'nameLong'
  if (!email) errors.email = 'emailRequired'
  else if (email.length > LIMITS.emailMax || !EMAIL.test(email)) errors.email = 'emailInvalid'
  if (!TOPICS.includes(topic)) errors.topic = 'topicRequired'
  if (!message) errors.message = 'messageRequired'
  else if (length(message) < LIMITS.messageMin) errors.message = 'messageShort'
  else if (length(message) > LIMITS.messageMax) errors.message = 'messageLong'
  return errors
}

const REFUSED = { name: 'nameShort', email: 'emailInvalid', topic: 'topicRequired', message: 'messageShort' }

/**
 * Resolves to { status: 'ok', ticket } or { status } with 'invalid' (plus `errors`),
 * 'rate_limited', 'network' (it may still have arrived), 'not_set_up', 'not_configured' or 'server'.
 */
export async function submitTicket(values, {
  lang = 'ar', website = '', config = DEFAULT_CONFIG, timeoutMs = REQUEST_TIMEOUT_MS, fetch: fetchImpl,
} = {}) {
  try {
    const ticket = tidyTicket(values)
    const errors = ticketErrors(ticket)
    if (Object.keys(errors).length) return { status: 'invalid', errors }
    if (!isConfigured(config)) return { status: 'not_configured' }
    const reply = await send(fetchImpl, `${baseUrl(config)}/rest/v1/rpc/submit_ticket`, {
      method: 'POST',
      headers: { ...apiHeaders(config), 'Content-Type': 'application/json' },
      body: JSON.stringify({
        p_name: ticket.name, p_email: ticket.email, p_topic: ticket.topic, p_message: ticket.message,
        p_lang: lang, p_website: website,
      }),
    }, timeoutMs)
    if (!reply) return { status: 'network' }
    if (reply.ok) {
      return typeof reply.body === 'string' && reply.body ? { status: 'ok', ticket: reply.body } : { status: 'server' }
    }
    const { code, message } = reply.body ?? {}
    if (reply.status === 429 || code === 'PT429') return { status: 'rate_limited' }
    if (['PGRST202', 'PGRST205', '42883', '42P01'].includes(code)) return { status: 'not_set_up' }
    if (code === '22023' && Object.hasOwn(REFUSED, message)) {
      return { status: 'invalid', errors: { [message]: REFUSED[message] } }
    }
    return { status: 'server' }
  } catch {
    return { status: 'server' }
  }
}
