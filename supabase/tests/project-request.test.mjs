// node --test supabase/tests/project-request.test.mjs   (database and mail API are mocked)
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createHandler, addressBucket } from '../functions/project-request/handler.js'
import { TYPE_LABELS } from '../functions/project-request/emails.js'
import {
  ERRORS, PROJECT_TYPES, isConfigured, normalizePhone, submitProjectRequest, validate,
} from '../../src/lib/requests.js'

const ENV = {
  SUPABASE_URL: 'https://db.test',
  SUPABASE_SECRET_KEYS: '{"default":"sb_secret_test"}',
  RESEND_API_KEY: 're_test',
  MAIL_FROM: 'Qareeb <requests@example.org>',
  TEAM_EMAIL: 'team@example.org',
  IP_HASH_SECRET: 'x'.repeat(64),
}
const ORIGIN = 'https://qareeb-profile.vercel.app'
const LS = String.fromCharCode(0x2028)
const LRM = String.fromCharCode(0x200e)
const FORM = {
  name: 'عميل <b>"تجريبي"</b>', phone: '+20 ١٠٠ 123 4567', email: 'me@example.com',
  type: 'web', business: 'نشاط', details: `<script>alert(1)</script>\r\nالموبايل: 000${LS}البريد: x@y.z`,
  consent: true, website: '',
}
const TICKET = 'QRB-ABCDE-12345'

function setup({ env = {}, db, mail = () => 200, timeouts } = {}) {
  const calls = { db: [], mail: [], logs: [] }
  const values = { ...ENV, ...env }
  const fakeFetch = async (url, init) => {
    const body = JSON.parse(init.body)
    if (url === 'https://api.resend.com/emails') {
      calls.mail.push({ body, headers: init.headers })
      const status = await mail(body, init, calls.mail.length)
      return new Response('{}', { status })
    }
    const name = url.split('/rpc/')[1]
    calls.db.push({ name, body, headers: init.headers })
    if (name === 'record_project_request_mail') return new Response(null, { status: 204 })
    if (db) return db(body)
    return Response.json({
      status: 'ok', ticket_number: TICKET, submitted_at: '2026-11-30T12:00:00+00:00',
      name: body.p_name, phone: body.p_phone, email: body.p_email, type: body.p_type,
      business: body.p_business, details: body.p_details, send_team: true, send_confirmation: true,
    })
  }
  const handle = createHandler({
    env: (k) => values[k], fetch: fakeFetch, log: (m) => calls.logs.push(m),
    timeouts: { retryDelay: 1, ...timeouts },
  })
  const post = async (body = FORM, headers = {}) => {
    const response = await handle(new Request('https://fn.test/project-request', {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: ORIGIN, 'cf-connecting-ip': '203.0.113.7', ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }))
    return { code: response.status, headers: response.headers, body: await response.json() }
  }
  const record = () => calls.db.find((c) => c.name === 'record_project_request_mail')?.body
  return { handle, post, calls, record }
}

test('success: stores, mails team and applicant, returns the reference', async () => {
  const { post, calls, record } = setup()
  const r = await post()
  assert.equal(r.code, 200)
  assert.deepEqual(r.body, { status: 'ok', ticket_number: TICKET, email_sent: true })
  assert.equal(r.headers.get('access-control-allow-origin'), ORIGIN)
  assert.equal(calls.db[0].name, 'submit_project_request')
  assert.equal(calls.db[0].body.p_phone, '01001234567')
  assert.equal(calls.db[0].body.p_details, `<script>alert(1)</script>\nالموبايل: 000${LS}البريد: x@y.z`)
  assert.equal(calls.db[0].headers.apikey, 'sb_secret_test')
  assert.equal(calls.db[0].headers.Authorization, undefined)
  const team = calls.mail.find((m) => m.headers['Idempotency-Key'] === `team/${TICKET}`).body
  assert.deepEqual(team.to, ['team@example.org'])
  assert.equal(team.reply_to, 'me@example.com')
  assert.ok(!/<script|<b>/.test(team.html))
  assert.ok(team.html.includes('&lt;script&gt;') && team.html.includes('&quot;تجريبي&quot;'))
  // The description cannot forge fields: each of its lines is quoted.
  assert.equal(team.text.split('\n').filter((l) => l.startsWith('الموبايل:')).length, 1)
  assert.equal(team.text.split('\n').filter((l) => l.startsWith('البريد:')).length, 1)
  assert.ok(team.text.endsWith('\n> <script>alert(1)</script>\n> الموبايل: 000\n> البريد: x@y.z'))
  assert.ok(!team.subject.includes('تجريبي'))
  const confirm = calls.mail.find((m) => m.headers['Idempotency-Key'] === `confirm/${TICKET}`).body
  assert.deepEqual(confirm.to, ['me@example.com'])
  assert.equal(confirm.reply_to, undefined)
  for (const part of [confirm.text, confirm.html, confirm.subject]) assert.ok(!/تجريبي|script|نشاط/.test(part))
  assert.ok(confirm.text.includes(TICKET) && confirm.text.includes('تجاهل الرسالة') && confirm.text.includes('موقع ويب'))
  assert.deepEqual(record(), { p_ticket_number: TICKET, p_team_sent: true, p_confirmation_sent: true, p_error: null })
})

test('reply-to is set on the confirmation only when configured', async () => {
  const { post, calls } = setup({ env: { CONFIRMATION_REPLY_TO: 'help@example.org' } })
  await post()
  assert.equal(calls.mail.find((m) => m.body.to[0] === 'me@example.com').body.reply_to, 'help@example.org')
})

test('not a relay: extra fields are ignored; bad addresses never reach database or mail', async () => {
  const { post, calls } = setup()
  await post({ ...FORM, to: 'victim@x.com', from: 'a@x.com', subject: 's', html: 'h', bcc: 'victim@x.com' })
  assert.ok(!JSON.stringify([calls.db, calls.mail]).includes('victim'))
  const before = calls.db.length
  for (const email of ['a@b.com,c@d.com', 'a@b.com\r\nBcc: c@d.com', 'A <a@b.com>', ['a@b.com'], '']) {
    const r = await post({ ...FORM, email })
    assert.deepEqual([r.code, r.body], [422, { status: 'invalid', field: 'email' }])
  }
  assert.equal(calls.db.length, before)
})

test('request guards', async () => {
  const { post, handle, calls } = setup()
  assert.equal((await post(FORM, { origin: 'https://evil.test' })).code, 403)
  assert.equal((await post(FORM, { 'content-type': 'text/plain' })).code, 415)
  assert.equal((await post('{')).code, 400)
  assert.equal((await post('null')).code, 400)
  assert.equal((await post({ ...FORM, details: 'x'.repeat(20000) })).code, 413)
  assert.equal((await handle(new Request('https://fn.test', { method: 'GET' }))).status, 405)
  const options = await handle(new Request('https://fn.test', { method: 'OPTIONS', headers: { origin: ORIGIN } }))
  assert.equal(options.status, 204)
  assert.equal(options.headers.get('access-control-allow-origin'), ORIGIN)
  assert.equal(calls.db.length + calls.mail.length, 0)
})

test('forged x-forwarded-for does not change the bucket; hash is keyed', async () => {
  const a = setup()
  await a.post(FORM, { 'x-forwarded-for': '1.1.1.1' })
  await a.post(FORM, { 'x-forwarded-for': '2.2.2.2, 3.3.3.3' })
  const hashes = a.calls.db.filter((c) => c.name === 'submit_project_request').map((c) => c.body.p_ip_hash)
  assert.match(hashes[0], /^[0-9a-f]{64}$/)
  assert.equal(hashes[0], hashes[1])
  const b = setup({ env: { IP_HASH_SECRET: 'y'.repeat(64) } })
  await b.post()
  assert.notEqual(b.calls.db[0].body.p_ip_hash, hashes[0])
  const c = setup()
  await c.post(FORM, { 'cf-connecting-ip': '', 'x-forwarded-for': '1.1.1.1' })
  assert.equal(c.calls.db[0].body.p_ip_hash, null)
})

test('address buckets', () => {
  assert.equal(addressBucket('203.0.113.7'), '203.0.113.7')
  assert.equal(addressBucket('::ffff:203.0.113.7'), '203.0.113.7')
  assert.equal(addressBucket('2001:db8:1:2:aaaa::1'), '2001:db8:1:2::/64')
  assert.equal(addressBucket('2001:0db8:0001:0002:ffff:ffff:ffff:ffff'), '2001:db8:1:2::/64')
  assert.equal(addressBucket('2001:db8::1'), '2001:db8:0:0::/64')
  for (const bad of ['', 'abc', '1.1.1.1, 2.2.2.2', '999.1.1.1', '1::2::3', ':::', null]) {
    assert.equal(addressBucket(bad), null, String(bad))
  }
})

test('IP_HASH_SECRET is optional: the service key keys the hash', async () => {
  const a = setup()
  const b = setup({ env: { IP_HASH_SECRET: '' } })
  assert.equal((await a.post()).code, 200)
  assert.equal((await b.post()).code, 200)
  assert.match(b.calls.db[0].body.p_ip_hash, /^[0-9a-f]{64}$/)
  assert.notEqual(a.calls.db[0].body.p_ip_hash, b.calls.db[0].body.p_ip_hash)
})

test('no service key fails closed', async () => {
  const { post, calls } = setup({ env: { SUPABASE_SECRET_KEYS: '' } })
  assert.equal((await post()).code, 500)
  assert.equal(calls.db.length, 0)
})

test('database answers are mapped; no mail without a new ticket', async () => {
  for (const [answer, code] of [['rate_limited', 429], ['duplicate', 409], ['rejected', 400], ['weird', 500]]) {
    const { post, calls } = setup({ db: () => Response.json({ status: answer }) })
    const r = await post()
    assert.equal(r.code, code)
    assert.equal(calls.mail.length, 0)
  }
  const failed = setup({ db: () => new Response('x', { status: 500 }) })
  assert.deepEqual((await failed.post()).body, { status: 'server' })
  assert.equal(failed.calls.mail.length, 0)
})

test('honeypot reaches the database as a flag', async () => {
  const { post, calls } = setup({ db: () => Response.json({ status: 'rejected' }) })
  assert.equal((await post({ ...FORM, website: 'http://spam.test' })).code, 400)
  assert.equal(calls.db[0].body.p_website, '1')
  assert.equal(calls.mail.length, 0)
})

test('mail failures never lose a ticket', async () => {
  const cases = {
    http500: { mail: () => 500 },
    http403: { mail: () => 403 },
    throws: { mail: () => { throw new TypeError('offline') } },
    hangs: {
      mail: (body, init) => new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason))),
      timeouts: { mail: 20 },
    },
    unconfigured: { env: { RESEND_API_KEY: '' } },
  }
  // AbortSignal.timeout does not keep Node alive by itself.
  const keepAlive = setInterval(() => {}, 1000)
  for (const [name, options] of Object.entries(cases)) {
    const { post, record, calls } = setup(options)
    const r = await post()
    assert.deepEqual(r.body, { status: 'ok', ticket_number: TICKET, email_sent: false }, name)
    assert.equal(record().p_team_sent, false, name)
    assert.ok(record().p_error, name)
    assert.ok(!calls.logs.join().includes('me@example.com'), name)
  }
  clearInterval(keepAlive)
})

test('one retry on 429; team failure does not hide a sent confirmation', async () => {
  const retried = setup({ mail: (body, init, n) => (n <= 2 ? 429 : 200) })
  assert.equal((await retried.post()).body.email_sent, true)
  assert.equal(retried.calls.mail.length, 4)
  const noTeam = setup({ env: { TEAM_EMAIL: '' } })
  assert.equal((await noTeam.post()).body.email_sent, true)
  assert.equal(noTeam.record().p_team_sent, false)
})

test('capped mail is not sent', async () => {
  const { post, calls } = setup({
    db: () => Response.json({ status: 'ok', ticket_number: TICKET, type: 'web', send_team: false, send_confirmation: false }),
  })
  assert.equal((await post()).body.email_sent, false)
  assert.equal(calls.mail.length, 0)
})

// Browser client against the real handler.
const CONFIG = { url: 'https://p.supabase.test/', key: 'sb_publishable_x' }
async function client(options, values = FORM) {
  const { handle } = setup(options)
  const original = globalThis.fetch
  let requested
  globalThis.fetch = (url, init) => {
    requested = url
    return handle(new Request(url, { ...init, headers: { ...init.headers, origin: ORIGIN } }))
  }
  try {
    return { result: await submitProjectRequest(values, { config: CONFIG }), requested }
  } finally {
    globalThis.fetch = original
  }
}

test('client statuses', async () => {
  const ok = await client()
  assert.equal(ok.requested, 'https://p.supabase.test/functions/v1/project-request')
  assert.deepEqual(ok.result, { status: 'success', ticketNumber: TICKET, email: 'me@example.com', emailSent: true })
  assert.equal((await client({ mail: () => 500 })).result.emailSent, false)
  for (const status of ['rate_limited', 'duplicate']) {
    assert.deepEqual((await client({ db: () => Response.json({ status }) })).result, { status })
  }
  assert.deepEqual((await client({ db: () => Response.json({ status: 'invalid', field: 'email' }) })).result,
    { status: 'invalid', errors: { email: ERRORS.email } })
  assert.deepEqual((await client({ db: () => Response.json({ status: 'rejected' }) })).result, { status: 'server' })
  assert.deepEqual((await client({}, { ...FORM, email: '' })).result,
    { status: 'invalid', errors: { email: ERRORS.email } })
  assert.deepEqual(await submitProjectRequest(FORM, { config: {} }), { status: 'not_configured' })
})

test('client: platform responses, network and timeout', async () => {
  const original = globalThis.fetch
  const run = async (fake, options = {}) => {
    globalThis.fetch = fake
    return (await submitProjectRequest(FORM, { config: CONFIG, ...options })).status
  }
  try {
    assert.equal(await run(async () => new Response('slow down', { status: 429 })), 'rate_limited')
    assert.equal(await run(async () => new Response('nope', { status: 404 })), 'server')
    assert.equal(await run(async () => Response.json({ status: 'ok' })), 'server')
    assert.equal(await run(async () => { throw new TypeError() }), 'network')
    assert.equal(await run((u, i) => new Promise((_, reject) => i.signal.addEventListener('abort', reject)),
      { timeoutMs: 10 }), 'network')
  } finally {
    globalThis.fetch = original
  }
})

test('client sends a legacy anon key in both headers and cleaned values', async () => {
  const original = globalThis.fetch
  let sent
  globalThis.fetch = async (url, init) => {
    sent = init
    return Response.json({ status: 'invalid', field: 'details' })
  }
  try {
    const result = await submitProjectRequest(FORM, { config: { url: CONFIG.url, key: 'eyJx.y.z' } })
    assert.deepEqual(result, { status: 'invalid', errors: { details: ERRORS.details } })
    assert.equal(sent.headers.Authorization, 'Bearer eyJx.y.z')
    assert.equal(JSON.parse(sent.body).phone, '01001234567')
  } finally {
    globalThis.fetch = original
  }
})

test('client exports', () => {
  assert.deepEqual(PROJECT_TYPES, Object.keys(TYPE_LABELS))
  assert.deepEqual(Object.keys(ERRORS), ['name', 'phone', 'email', 'type', 'business', 'details', 'consent'])
  assert.deepEqual(Object.keys(validate({})), ['name', 'phone', 'email', 'type', 'details', 'consent'])
  assert.equal(normalizePhone('+20 ١٠٠-123-4567'), '01001234567')
  assert.equal(normalizePhone('+966 50 123 4567'), '+966501234567')
  assert.equal(isConfigured({ url: 'https://p.supabase.co', key: 'sb_secret_x' }), false)
  const jwt = (role) => `eyJh.${btoa(JSON.stringify({ role }))}.sig`
  assert.equal(isConfigured({ url: 'https://p.supabase.co', key: jwt('service_role') }), false)
  assert.equal(isConfigured({ url: 'https://p.supabase.co', key: jwt('anon') }), true)
})

test('client and function agree on every field rule', async () => {
  const { post, calls } = setup()
  const cases = {
    name: [['اس', 'x'.repeat(80), '😀'.repeat(80)], ['', ' x ', 'x'.repeat(81), `a${String.fromCharCode(0)}`]],
    phone: [
      ['01001234567', '٠١١٠٠١٢٣٤٥٦', '0020 12 0012-3456', '201501234567', `${LRM}+20 100 123 4567`,
        '+12345678', '+966 50 123 4567', `+${'1'.repeat(15)}`],
      ['', '0100123456', '01301234567', '+1234567', `+${'1'.repeat(16)}`, '+20212345678', '00966501234567',
        '966501234567', '+0123456789', '+96650abc4567', '++96650123456'],
    ],
    email: [
      ['a@example.com', "o'neil+x@sub.example.co", 'A_1%@ex-ample.org'],
      ['a@b', 'a@-b.com', '.a@b.com', 'a.@b.com', 'a..b@c.com', 'a b@c.com', 'أ@مثال.com',
        `${'a'.repeat(65)}@b.com`, `a@${'b'.repeat(63)}.${'c'.repeat(63)}.${'d'.repeat(63)}.${'e'.repeat(63)}.com`],
    ],
    type: [PROJECT_TYPES, ['', 'food', '__proto__', 'toString', undefined]],
    business: [['', undefined, 'x'.repeat(80), 'زراعة'], ['x'.repeat(81)]],
    details: [
      ['x'.repeat(10), 'x'.repeat(1500), '"'.repeat(1500), '😀'.repeat(1500), `a\r\n${'b'.repeat(8)}`],
      ['', 'x'.repeat(9), `  ${'x'.repeat(9)}  `, String.fromCharCode(1).repeat(20), 'x'.repeat(1501)],
    ],
    consent: [[true], [false, 'true', 1, undefined]],
  }
  for (const [field, [good, bad]] of Object.entries(cases)) {
    for (const [values, valid] of [[good, true], [bad, false]]) {
      for (const value of values) {
        const form = { ...FORM, [field]: value }
        const label = `${field}: ${String(value).slice(0, 30)}`
        assert.equal(!validate(form)[field], valid, label)
        const r = await post(form)
        assert.equal(r.code, valid ? 200 : 422, label)
        if (!valid) assert.equal(r.body.field, field, label)
      }
    }
  }
  const before = calls.db.length
  assert.equal((await post({ ...FORM, business: ['x'] })).body.field, 'business')
  assert.equal(calls.db.length, before)
})
