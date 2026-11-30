// node --test supabase/tests/cms.test.mjs   (fetch is mocked; no network, no database)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as lib from '../../src/lib/cms.js'
import * as portfolio from '../../src/content/portfolio.js'

const config = { url: 'https://x.supabase.co/', key: 'eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiYW5vbiJ9.sig' }
const ID = '10000000-0000-0000-0000-000000000001'
const NOW = 1_000_000_000
const reply = (body, status = 200) => new Response(body === undefined ? null : JSON.stringify(body), { status })
const tokens = (n = 1, expires = 3600) => ({
  access_token: `access${n}`, refresh_token: `refresh${n}`, expires_at: NOW / 1000 + expires,
  user: { id: 'u1', email: 'a@example.com' },
})

// handler(call) returns a Response, or throws to simulate a network failure.
function mock(handler) {
  const calls = []
  const fetch = async (url, init = {}) => {
    const call = { url, path: url.replace('https://x.supabase.co', ''), method: init.method ?? 'GET', ...init }
    calls.push(call)
    return handler(call, calls)
  }
  return { fetch, calls }
}
function memory(initial) {
  const map = new Map(initial ? [[lib.SESSION_KEY, JSON.stringify(initial)]] : [])
  return { map, getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: (k) => map.delete(k) }
}
const stored = (expiresAt = NOW + 3600_000) => ({
  accessToken: 'access1', refreshToken: 'refresh1', expiresAt, userId: 'u1', email: 'a@example.com',
})
function client(handler, { session = stored(), ...options } = {}) {
  const m = mock(handler)
  const storage = memory(session)
  return { ...m, storage, cms: lib.createCms({ config, storage, fetch: m.fetch, now: () => NOW, ...options }) }
}
const defaults = () => lib.mergeContent()

test('isConfigured refuses missing and secret keys', () => {
  assert.equal(lib.isConfigured(config), true)
  assert.equal(lib.isConfigured({ url: '', key: 'k' }), false)
  assert.equal(lib.isConfigured({ url: config.url, key: 'sb_secret_abc' }), false)
  const service = `eyJ.${btoa('{"role":"service_role"}')}.s`
  assert.equal(lib.isConfigured({ url: config.url, key: service }), false)
})

test('defaults match portfolio.js and are copies', () => {
  const content = defaults()
  for (const [key, value] of Object.entries(portfolio)) assert.deepEqual(content[key], value, key)
  content.profile.name.en = 'changed'
  assert.notEqual(portfolio.profile.name.en, 'changed')
  assert.ok(lib.SECTION_KEYS.includes('profile') && !lib.SECTION_KEYS.includes('projects'))
})

test('loadContent: not configured makes no request', async () => {
  const m = mock(() => assert.fail('no request expected'))
  assert.deepEqual(await lib.loadContent({ config: {}, fetch: m.fetch }), defaults())
  assert.equal(m.calls.length, 0)
})

test('loadContent falls back on every kind of failure', async () => {
  const handlers = [
    () => { throw new TypeError('offline') },
    () => reply({ code: 'PGRST205', message: 'missing table' }, 404),
    () => reply({ message: 'boom' }, 500),
    () => new Response('<html>', { status: 200 }),
    () => reply({ not: 'a list' }),
    () => reply([null, 5, 'x']),
  ]
  for (const handler of handlers) {
    assert.deepEqual(await lib.loadContent({ config, fetch: mock(handler).fetch }), defaults())
  }
  const hanging = (url, { signal }) => new Promise((_, reject) => signal.addEventListener('abort', () => reject(new Error('aborted'))))
  assert.deepEqual(await lib.loadContent({ config, fetch: hanging, timeoutMs: 10 }), defaults())
})

test('loadContent merges saved content and asks only for published projects, anonymously', async () => {
  const m = mock(({ path }) => (path.startsWith('/rest/v1/site_content')
    ? reply([
      { key: 'profile', data: { email: 'me@example.com', github: '', name: { en: 'New' }, title: 7, extra: 'kept' } },
      { key: 'stats', data: [{ value: '1', en: 'one' }, 'junk'] },
      { key: 'experience', data: [{ company: 'C', en: { role: 'R' } }] },
      { key: 'hero', data: ['wrong type'] },
      { key: 'unknown', data: {} },
    ])
    : reply([{ id: ID, data: { en: { title: 'P' }, image: 'u', id: 'ignored' } }])))
  const content = await lib.loadContent({ config, fetch: m.fetch })
  assert.equal(content.profile.email, 'me@example.com')
  assert.equal(content.profile.github, '')
  assert.deepEqual(content.profile.name, { ar: portfolio.profile.name.ar, en: 'New' })
  assert.deepEqual(content.profile.title, portfolio.profile.title)
  assert.equal(content.profile.extra, 'kept')
  assert.deepEqual(content.stats, [{ value: '1', ar: '', en: 'one' }])
  // Missing fields of a list item are empty, never borrowed from a default entry.
  assert.deepEqual(content.experience, [{ company: 'C', current: false, url: '', logo: '',
    ar: { type: '', role: '', about: '', points: [] }, en: { type: '', role: 'R', about: '', points: [] } }])
  assert.deepEqual(content.hero, portfolio.hero)
  assert.equal('unknown' in content, false)
  assert.deepEqual(content.projects, [{ id: ID, image: 'u', stack: [], icon: '', cover: '', links: [],
    slug: '', concept: false, accent: '', demo: '', screens: [], embed: '',
    ar: { title: '', category: '', role: '', summary: '', features: [] },
    en: { title: 'P', category: '', role: '', summary: '', features: [] } }])
  const projects = m.calls.find((c) => c.path.startsWith('/rest/v1/projects'))
  assert.match(projects.path, /published=eq\.true/)
  for (const call of m.calls) assert.equal(call.headers.Authorization, `Bearer ${config.key}`)
})

test('loadContent keeps the half that worked; publishable key sends no bearer', async () => {
  const m = mock(({ path }) => {
    if (path.includes('site_content')) return reply({}, 500)
    return reply([{ id: ID, data: {} }])
  })
  const content = await lib.loadContent({ config: { url: config.url, key: 'sb_publishable_x' }, fetch: m.fetch })
  assert.equal(content.projects.length, 1)
  assert.deepEqual(content.profile, portfolio.profile)
  assert.equal(m.calls[0].headers.Authorization, undefined)
})

test('skills keep both item forms; project links are always safe to render', () => {
  const content = lib.mergeContent(
    { skills: [{ group: { en: 'G' }, items: ['Dart', { name: 'Flutter', icon: 'https://x/i.png' }, null, 4, ['x']] }] },
    [{ id: ID, data: { links: 'bad', cover: 5 } }, { id: 'b', data: { links: [null, { url: 'https://x' }] } }])
  assert.deepEqual(content.skills,
    [{ group: { ar: '', en: 'G' }, items: ['Dart', { name: 'Flutter', icon: 'https://x/i.png' }] }])
  assert.deepEqual(content.projects.map((p) => p.links), [[], [{ label: '', url: 'https://x' }]])
  assert.equal(content.projects[0].cover, '')
})

test('education and the new project fields are shaped safely', () => {
  const content = lib.mergeContent(
    { education: [{ en: { degree: 'D', years: 2020 } }, 'junk'], services: [{ en: { title: 'S' } }],
      projectsText: { showSamples: false } },
    [{ id: ID, data: { concept: 'yes', screens: ['https://x/1.png', 7, null], demo: 4 } },
      { id: 'b', data: { concept: true, slug: 's', accent: '#112233' } }])
  const blank = { degree: '', school: '', years: '', note: '' }
  assert.deepEqual(content.education, [{ example: false, ar: blank, en: { ...blank, degree: 'D' } }])
  // Rows saved for the removed services and process sections are ignored.
  assert.equal(content.services, undefined)
  assert.equal(content.projectsText.showSamples, false)
  assert.equal(content.projectsText.en.concept, portfolio.projectsText.en.concept)
  const [bad, good] = content.projects
  assert.deepEqual([bad.concept, bad.screens, bad.demo], [false, ['https://x/1.png'], ''])
  assert.deepEqual([good.concept, good.slug, good.accent], [true, 's', '#112233'])
  for (const key of ['education', 'educationText']) assert.ok(lib.SECTION_KEYS.includes(key))
  for (const key of ['services', 'servicesText', 'process', 'processText']) assert.ok(!lib.SECTION_KEYS.includes(key))
})

test('an emptied education list stays empty; the bundled study is real and complete', () => {
  assert.deepEqual(lib.mergeContent({ education: [] }).education, [])
  for (const study of portfolio.education) {
    assert.equal(study.example, false)
    for (const lang of ['ar', 'en']) assert.ok(study[lang].degree && study[lang].school && study[lang].years)
  }
})

test('content saved before the new fields existed still loads', () => {
  const content = lib.mergeContent({
    experience: [{ company: 'X', ar: { role: 'r' }, en: { role: 'r' } }],
    contact: { en: { title: 'T' } },
  })
  assert.deepEqual([content.experience[0].logo, content.experience[0].en.type], ['', ''])
  assert.equal(content.contact.en.availability, '')
})

test('bundled projects: the real apps, then our own designs, each complete in both languages', () => {
  const [first, second, ...designs] = portfolio.projects
  assert.equal(new Set(portfolio.projects.map((p) => p.slug)).size, portfolio.projects.length)
  assert.deepEqual([first.slug, first.concept, second.slug, second.concept], ['amanx-executive', false, 'hawaliik', false])
  assert.equal(designs.length, 6)
  for (const project of designs) {
    assert.equal(project.concept, true)
    assert.deepEqual(project.links, [])
  }
  for (const project of portfolio.projects) {
    for (const lang of ['ar', 'en']) assert.ok(project[lang].title && project[lang].summary && project[lang].features.length)
  }
})

test('merge ignores prototype keys', async () => {
  const body = '[{"key":"profile","data":{"__proto__":{"polluted":1},"constructor":"x"}}]'
  const m = mock(({ path }) => (path.includes('site_content') ? new Response(body) : reply([])))
  const content = await lib.loadContent({ config, fetch: m.fetch })
  assert.equal(content.profile.polluted, undefined)
  assert.equal(Object.hasOwn(content.profile, 'constructor'), false)
  assert.equal({}.polluted, undefined)
})

test('signIn stores tokens, never the password', async () => {
  const { cms, storage, calls } = client(() => reply(tokens()), { session: null })
  const seen = []
  cms.onAuthChange((s) => seen.push(s))
  const result = await cms.signIn(' a@example.com ', 'p@ss word ')
  assert.equal(result.status, 'ok')
  assert.deepEqual(result.data, { userId: 'u1', email: 'a@example.com', expiresAt: NOW + 3600_000 })
  assert.equal(calls[0].path, '/auth/v1/token?grant_type=password')
  assert.deepEqual(JSON.parse(calls[0].body), { email: 'a@example.com', password: 'p@ss word ' })
  assert.ok(!storage.map.get(lib.SESSION_KEY).includes('p@ss'))
  assert.equal(seen.length, 1)
  assert.ok(!('accessToken' in seen[0]))
})

test('signIn distinguishes failures', async () => {
  const cases = [
    [() => reply({ error_code: 'invalid_credentials' }, 400), 'invalid_credentials'],
    [() => reply({ error: 'invalid_grant', error_description: 'Email not confirmed' }, 400), 'email_not_confirmed'],
    [() => reply({}, 429), 'rate_limited'],
    [() => reply({}, 500), 'server'],
    [() => reply({}), 'server'],
    [() => { throw new Error() }, 'network'],
  ]
  for (const [handler, status] of cases) {
    const { cms } = client(handler, { session: null })
    assert.equal((await cms.signIn('a@example.com', 'x')).status, status)
    assert.equal(cms.getSession(), null)
  }
  const { cms, calls } = client(() => reply({}), { session: null })
  assert.deepEqual(await cms.signIn('', ''), { status: 'invalid', errors: { email: 'required', password: 'required' } })
  assert.equal(calls.length, 0)
  assert.equal((await lib.createCms({ config: {} }).signIn('a', 'b')).status, 'not_configured')
})

test('every admin call needs configuration and a session', async () => {
  const run = (c) => [c.isAdmin(), c.getAll(), c.saveSection('profile', {}), c.createProject(),
    c.updateProject(ID, { published: true }), c.deleteProject(ID), c.reorderProjects([ID]),
    c.uploadMedia(new Blob(['x'], { type: 'image/png' })), c.refreshSession()]
  const signedOut = client(() => assert.fail('no request expected'), { session: null })
  for (const r of await Promise.all(run(signedOut.cms))) assert.equal(r.status, 'unauthenticated')
  for (const r of await Promise.all(run(lib.createCms({ config: {} })))) assert.equal(r.status, 'not_configured')
})

test('session is restored from storage; broken storage is tolerated', async () => {
  assert.equal(client(() => reply(true)).cms.getSession().email, 'a@example.com')
  const broken = { getItem: () => '{bad', setItem: () => { throw new Error() }, removeItem: () => {} }
  const m = mock(() => reply(tokens()))
  const cms = lib.createCms({ config, storage: broken, fetch: m.fetch })
  assert.equal(cms.getSession(), null)
  assert.equal((await cms.signIn('a@example.com', 'x')).status, 'ok')
  assert.ok(cms.getSession())
})

test('near expiry: one refresh shared by concurrent calls', async () => {
  const { cms, calls, storage } = client(
    ({ path }) => (path.startsWith('/auth') ? reply(tokens(2)) : reply(true)),
    { session: stored(NOW + 1000) })
  const results = await Promise.all([cms.isAdmin(), cms.isAdmin(), cms.isAdmin()])
  assert.ok(results.every((r) => r.status === 'ok' && r.data === true))
  assert.equal(calls.filter((c) => c.path.includes('grant_type=refresh_token')).length, 1)
  assert.ok(calls.filter((c) => c.path.startsWith('/rest')).every((c) => c.headers.Authorization === 'Bearer access2'))
  assert.match(storage.map.get(lib.SESSION_KEY), /refresh2/)
})

test('401 refreshes once and retries; a second 401 signs out', async () => {
  const good = client(({ path, headers }) => {
    if (path.startsWith('/auth')) return reply(tokens(2))
    return headers.Authorization === 'Bearer access1' ? reply({ message: 'JWT expired' }, 401) : reply(false)
  })
  assert.deepEqual(await good.cms.isAdmin(), { status: 'ok', data: false })
  assert.equal(good.calls.length, 3)
  const bad = client(({ path }) => (path.startsWith('/auth') ? reply(tokens(2)) : reply({}, 401)))
  assert.equal((await bad.cms.isAdmin()).status, 'unauthenticated')
  assert.equal(bad.cms.getSession(), null)
  assert.equal(bad.calls.length, 3)
})

test('refresh: rejected token signs out, network failure keeps the session', async () => {
  const rejected = client(() => reply({ error: 'invalid_grant' }, 400), { session: stored(NOW - 1) })
  assert.equal((await rejected.cms.isAdmin()).status, 'unauthenticated')
  assert.equal(rejected.storage.map.size, 0)
  const offline = client(() => { throw new Error() }, { session: stored(NOW - 1) })
  assert.equal((await offline.cms.isAdmin()).status, 'network')
  assert.ok(offline.cms.getSession())
  // Not yet expired: the old token is still used when only the refresh fails.
  const early = client(({ path }) => (path.startsWith('/auth') ? reply({}, 500) : reply(true)),
    { session: stored(NOW + 30_000) })
  assert.equal((await early.cms.isAdmin()).status, 'ok')
})

test('signOut clears locally, revokes this session only, and wins over a pending refresh', async () => {
  const { cms, calls, storage } = client(() => reply(undefined, 204))
  assert.equal((await cms.signOut()).status, 'ok')
  assert.equal(calls[0].path, '/auth/v1/logout?scope=local')
  assert.equal(calls[0].headers.Authorization, 'Bearer access1')
  assert.equal(storage.map.size, 0)

  const offline = client(() => { throw new Error() })
  assert.equal((await offline.cms.signOut()).status, 'network')
  assert.equal(offline.cms.getSession(), null)

  const expired = client(({ path }) => (path.includes('refresh') ? reply(tokens(2)) : reply(undefined, 204)),
    { session: stored(NOW - 1) })
  assert.equal((await expired.cms.signOut()).status, 'ok')
  assert.equal(expired.calls[1].headers.Authorization, 'Bearer access2')

  let release
  const racing = client(({ path }) => (path.includes('refresh')
    ? new Promise((resolve) => { release = () => resolve(reply(tokens(2))) })
    : reply(undefined, 204)))
  const pending = racing.cms.refreshSession()
  await racing.cms.signOut()
  release()
  assert.equal((await pending).status, 'unauthenticated')
  assert.equal(racing.cms.getSession(), null)
  assert.equal(racing.storage.map.size, 0)
})

test('getAll: refuses non-admins, returns drafts for admins, reports missing tables', async () => {
  const outsider = client(() => reply(false))
  assert.equal((await outsider.cms.getAll()).status, 'forbidden')
  assert.equal(outsider.calls.length, 1)

  const row = { id: ID, position: 0, published: false, data: {}, created_at: 'c', updated_at: 'u' }
  const admin = client(({ path }) => {
    if (path.includes('is_admin')) return reply(true)
    if (path.includes('site_content')) return reply([{ key: 'profile', data: { email: 'e' }, updated_at: 't' }])
    return reply([row])
  })
  const { status, data } = await admin.cms.getAll()
  assert.equal(status, 'ok')
  assert.equal(data.content.profile.email, 'e')
  assert.equal('projects' in data.content, false)
  assert.deepEqual(data.updatedAt, { profile: 't' })
  assert.deepEqual(data.projects, [{ id: ID, position: 0, published: false, data: {}, createdAt: 'c', updatedAt: 'u' }])
  assert.ok(!admin.calls.some((c) => c.path.includes('published=eq.true')))

  const missing = client(() => reply({ code: 'PGRST202' }, 404))
  assert.equal((await missing.cms.getAll()).status, 'not_set_up')
})

test('saveSection upserts and validates', async () => {
  const { cms, calls } = client(() => reply([{ key: 'profile', data: { a: 1 }, updated_at: 't' }], 201))
  assert.deepEqual(await cms.saveSection('profile', { a: 1 }),
    { status: 'ok', data: { key: 'profile', data: { a: 1 }, updatedAt: 't' } })
  assert.equal(calls[0].path, '/rest/v1/site_content?on_conflict=key')
  assert.equal(calls[0].headers.Prefer, 'resolution=merge-duplicates,return=representation')
  assert.deepEqual(JSON.parse(calls[0].body), { key: 'profile', data: { a: 1 } })
  const circular = {}
  circular.self = circular
  for (const [key, data, errors] of [
    ['projects', [], { key: 'unknown' }], ['nope', {}, { key: 'unknown' }],
    ['stats', {}, { data: 'type' }], ['profile', 'x', { data: 'type' }], ['profile', circular, { data: 'type' }],
    ['profile', { big: 'ا'.repeat(60000) }, { data: 'size' }],
  ]) assert.deepEqual(await cms.saveSection(key, data), { status: 'invalid', errors })
  assert.equal(calls.length, 1)
})

test('server errors are reported distinctly', async () => {
  for (const [body, status, expected] of [
    [{ code: '42501' }, 403, 'forbidden'], [{ code: '23505' }, 409, 'duplicate'], [{}, 429, 'rate_limited'],
    [{ code: '23514' }, 400, 'invalid'], [{ code: 'PGRST205' }, 404, 'not_set_up'], [{}, 500, 'server'],
  ]) {
    const { cms } = client(() => reply(body, status))
    assert.equal((await cms.saveSection('profile', {})).status, expected)
  }
  assert.equal((await client(() => { throw new Error() }).cms.saveSection('profile', {})).status, 'network')
  assert.equal((await client(() => new Response('<html>')).cms.saveSection('profile', {})).status, 'server')
})

test('createProject appends a draft at the end', async () => {
  const { cms, calls } = client(({ method }) => (method === 'GET'
    ? reply([{ position: 4 }])
    : reply([{ id: ID, position: 5, published: false, data: {} }], 201)))
  assert.equal((await cms.createProject()).data.id, ID)
  assert.deepEqual(JSON.parse(calls[1].body), { data: {}, published: false, position: 5 })
  assert.deepEqual((await cms.createProject({ data: [], published: 'yes', position: -1 })).errors,
    { data: 'type', published: 'type', position: 'type' })
  assert.equal(calls.length, 2)
})

test('update and delete: success, validation, not_found and forbidden', async () => {
  const done = client(() => reply([{ id: ID, position: 0, published: true, data: {} }]))
  assert.equal((await done.cms.updateProject(ID, { published: true, id: 'other' })).data.published, true)
  assert.equal(done.calls[0].path, `/rest/v1/projects?id=eq.${ID}`)
  assert.equal(done.calls[0].method, 'PATCH')
  assert.deepEqual(JSON.parse(done.calls[0].body), { published: true })
  assert.deepEqual(await done.cms.deleteProject(ID), { status: 'ok', data: { id: ID } })
  assert.equal((await done.cms.updateProject('1 or 1', {})).errors.id, 'format')
  assert.equal((await done.cms.deleteProject('*')).errors.id, 'format')
  assert.equal((await done.cms.updateProject(ID, {})).errors.data, 'required')
  assert.equal(done.calls.length, 2)
  for (const [admin, status] of [[true, 'not_found'], [false, 'forbidden']]) {
    const { cms } = client(({ path }) => reply(path.includes('is_admin') ? admin : []))
    assert.equal((await cms.updateProject(ID, { published: true })).status, status)
    assert.equal((await cms.deleteProject(ID)).status, status)
  }
})

test('reorderProjects calls the function once', async () => {
  const { cms, calls } = client(() => reply(undefined, 204))
  assert.equal((await cms.reorderProjects([ID])).status, 'ok')
  assert.equal(calls[0].path, '/rest/v1/rpc/reorder_projects')
  assert.deepEqual(JSON.parse(calls[0].body), { ids: [ID] })
  for (const bad of [null, ['x'], [ID, ID]]) assert.equal((await cms.reorderProjects(bad)).status, 'invalid')
  assert.equal(calls.length, 1)
  const stale = client(() => reply({ code: '22023' }, 400))
  assert.deepEqual(await stale.cms.reorderProjects([ID]), { status: 'invalid', errors: { ids: 'rejected' } })
})

test('uploadMedia validates, uploads and returns the public URL', async () => {
  const { cms, calls } = client(() => reply({ Key: 'media/x' }))
  const file = new Blob(['x'], { type: 'image/png' })
  const { status, data } = await cms.uploadMedia(file)
  assert.equal(status, 'ok')
  assert.match(data.path, /^[0-9a-f-]+\.png$/)
  assert.equal(data.url, `https://x.supabase.co/storage/v1/object/public/media/${data.path}`)
  assert.equal(calls[0].path, `/storage/v1/object/media/${data.path}`)
  assert.equal(calls[0].body, file)
  assert.equal(calls[0].headers['Content-Type'], 'image/png')
  assert.equal(calls[0].headers.Authorization, 'Bearer access1')
  for (const [bad, code] of [
    [null, 'required'], [new Blob([], { type: 'image/png' }), 'required'],
    [new Blob(['<svg/>'], { type: 'image/svg+xml' }), 'type'], [new Blob(['x'], { type: 'toString' }), 'type'],
    [new Blob([new Uint8Array(lib.MAX_MEDIA_BYTES + 1)], { type: 'image/png' }), 'size'],
  ]) assert.deepEqual(await cms.uploadMedia(bad), { status: 'invalid', errors: { file: code } })
  assert.equal(calls.length, 1)
  for (const [body, expected] of [
    [{ statusCode: '403', message: 'new row violates row-level security policy' }, 'forbidden'],
    [{ statusCode: '404', message: 'Bucket not found' }, 'not_set_up'],
    [{ statusCode: '413' }, 'invalid'], [{ statusCode: '409' }, 'duplicate'],
  ]) assert.equal((await client(() => reply(body, 400)).cms.uploadMedia(file)).status, expected)
})
