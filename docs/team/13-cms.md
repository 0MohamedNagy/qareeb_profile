# 13. Portfolio CMS (back end)

Edits the site content, projects, icons and photo from a dashboard. Nothing here has been applied to the live Supabase project.

Files: `supabase/migrations/20261130020000_portfolio_cms.sql`, `src/lib/cms.js`, `supabase/tests/` (`cms.test.sql`, `cms_stubs.sql`, `cms.test.mjs`; reuses `setup_supabase_roles.sql`).

## Owner setup (once)
Project `mvhckoffczgybaokqezx`, Supabase dashboard.

1. **Check the names are free** (SQL Editor). All three must be `null`:
   ```sql
   select to_regclass('public.admins'), to_regclass('public.site_content'), to_regclass('public.projects');
   ```
2. **Apply the migration** (already applied to the live project on 2026-11-30; skip): paste the whole file `20261130020000_portfolio_cms.sql` into the SQL Editor and run it once. Do **not** use `supabase db push`: it would also try the older project-request migration, which was never applied and is no longer wanted.
3. **Disable public signups**: Authentication, Sign In / Providers: turn off "Allow new users to sign up". Keep anonymous sign-ins off. (The database stays safe even if this is left on.)
4. **Create your user**: Authentication, Users, Add user, Create new user. Use your email, a long unique password, and tick auto confirm. Never put the password in the repo or in a chat.
5. **Make that user an admin** (replace the email). It must return exactly one row:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where lower(email) = lower('YOUR_EMAIL')
   returning user_id;
   ```
6. **Check**:
   ```sql
   select u.email, a.created_at from public.admins a join auth.users u on u.id = a.user_id;  -- only you
   select policyname, cmd, roles, qual, with_check from pg_policies
   where schemaname = 'storage' and tablename = 'objects';
   ```
   Policies add up: apart from the four `media_*` ones, no older policy may let `anon` or `authenticated` write to any bucket without a condition that excludes `media`.
7. The site needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (public anon / publishable key only), already named in `.env.production`. They are read at build time.

Remove an admin: `delete from public.admins where user_id = '...';` (immediate).

## Database

| Object | anon | signed in, not admin | admin |
|---|---|---|---|
| `site_content` | read | read | read, write |
| `projects`, published | read | read | read, write |
| `projects`, drafts | none | none | read, write |
| `admins` | none | none | none through the API (SQL Editor only) |
| `is_admin()` | no execute | returns false | returns true |
| `reorder_projects(ids)` | no execute | refused | allowed |
| bucket `media` | download by URL | download by URL | upload, list, replace, delete |

- **Everything in `site_content` is public** as soon as it is saved. Only projects have drafts.
- Every file in `media` is public to anyone with its URL, including files used only by drafts.
- Limits: 200,000 bytes per `data` value in the database (the client stops at 100,000); files up to 5 MB.
- File types: JPEG, PNG, WebP, GIF, AVIF. **No SVG**: it can run script when its URL is opened, and sanitising it needs more than this setup has. Export icons as PNG or WebP.

## Data shapes

`site_content(key, data, updated_at)`: `key` is an export name of `src/content/portfolio.js`, `data` is that export's whole value. Keys: `profile`, `ui`, `hero`, `stats`, `about`, `educationText`, `education`, `experienceText`, `experience`, `projectsText`, `skillsText`, `skills`, `contact` (`SECTION_KEYS` follows the file automatically). `portfolio.js` remains the reference for each shape. No SQL change is needed for new keys or project fields: both are JSON inside the existing columns.

| Key | Shape (beyond plain bilingual texts) | Dashboard tab |
|---|---|---|
| `about` | `{ ar: { label, title: [''], body: [''], points: [{ title, text, icon? }], facts: [{ value, label }] }, en }` | عنّي |
| `education` | `[{ example, ar: { degree, school, years, note }, en }]`, in order. `example: true` shows the example badge (the defaults are placeholders). An empty list hides the section | التعليم |
| `educationText` | `{ ar: { label, title, lead, example }, en }` (`example` is the badge word) | التعليم |
| `experience` | `[{ company, current, url, logo, ar: { type, role, about, points: [''] }, en }]` | الخبرة |
| `experienceText` | `{ ar: { label, title, now, companies }, en }` | الخبرة |
| `contact` | `{ ar: { ..., availability, next: { title, one, two, three }, form: { ... } }, en }`; the availability badge shows only when filled in, an empty `next` step is hidden, an empty `form` text falls back to the default | التواصل |
| `skills` | `[{ group: { ar, en }, items: ['Dart' or { name, icon }] }]` | المهارات |
| `projectsText` | `{ showSamples: true, ar: {...}, en }`: section, list page and case study wording, including the `concept` badge | المشاريع |

`projects(id, position, published, data, created_at, updated_at)`. `data`:
```js
{
  ar: { title: '', category: '', role: '', summary: '', features: [''] },
  en: { title: '', category: '', role: '', summary: '', features: [''] },
  slug: '',       // /projects/<slug>; empty: made from the English title, else the id. Repeats get a number
  concept: false, // true shows the "concept" badge and calls the stack "suggested"
  accent: '',     // '#rrggbb'; empty or invalid uses cobalt
  demo: '',       // built-in prototype: guard, wholesale, delivery, clinic, salon, farm (src/prototypes/ids.js)
  screens: [''],  // screenshot URLs; any valid one replaces the built-in prototype
  stack: [''],
  icon: '',   // image URL (uploadMedia)
  cover: '',  // card picture; empty shows the first screenshot, the prototype or generated art
  links: [{ label: '', url: '' }],
}
```
Icons elsewhere: a skill item is `'Dart'` or `{ name, icon }`; an About point may have `icon`; the photo is `profile.photo`.

### How saved content merges over the defaults
- Objects merge field by field. A missing, `null` or wrong-type value keeps the default. An empty string is a real value (it hides the field).
- A saved list replaces the default list, including an empty one. Items of the wrong type are dropped. Missing fields inside an item become empty, never another entry's text.
- Extra fields are kept. Section keys that `portfolio.js` does not export are ignored, including rows saved earlier for the removed `services`, `servicesText`, `process` and `processText` (they can stay in the database).
- Published projects replace `portfolio.projects`. With **no** published projects the default list is used: six sample concept apps (`concept: true`, `builtin: true`, invented names, no links). `projectsText.showSamples: false` hides them, leaving the empty state.
- To edit the samples, use "نسخ النماذج للقائمة" on the empty projects list. It creates them as drafts (without `id` and `builtin`). Publishing **any** project replaces all the built-in samples, so publish every one you want to keep.
- The words and sample data inside the built-in prototypes live in `src/prototypes/`; they are not editable from the dashboard. A real project should use `screens`.
- The field is `demo`, not `prototype`: the merge drops keys named `prototype`, `constructor` and `__proto__`.
- URLs are not checked here; the components filter them (`src/lib/url.js`).

## `src/lib/cms.js`

Public site (anonymous, never rejects, 8 s timeout, silent fallback per request):
```js
const content = await loadContent()   // same keys as portfolio.js; pass to <ContentContext value={content}>
mergeContent(sections, projectRows)   // the same merge, for a live preview; mergeContent() = the defaults
```

Dashboard. Each call resolves to `{ status, data?, errors? }`; check `status === 'ok'`.

| Call | `data` on `ok` |
|---|---|
| `signIn(email, password)` | `{ userId, email, expiresAt }` |
| `signOut()` | `null` |
| `refreshSession()` | session (normally automatic) |
| `getSession()` | not a promise: session or `null` |
| `onAuthChange(fn)` | returns an unsubscribe function; `fn(session or null)` |
| `isAdmin()` | `true` / `false` (read `data`, not the result object) |
| `getAll()` | `{ content, sections, updatedAt, projects }`. `content`: merged sections without projects; `sections`: only what is saved; `projects`: drafts too |
| `saveSection(key, data)` | `{ key, data, updatedAt }`. Replaces the section |
| `createProject({ data, published, position })` | project. Defaults: `{}`, draft, last |
| `updateProject(id, { data, published, position })` | project. Send any subset; `data` replaces the whole object |
| `deleteProject(id)` | `{ id }` |
| `reorderProjects(ids)` | `null`. All project ids in the new order, applied in one transaction |
| `uploadMedia(file)` | `{ path, url }`. Save `url` in a section or project afterwards |

A project is `{ id, position, published, data, createdAt, updatedAt }`. In `getAll`, `data` is raw as stored and may lack fields.

| `status` | Meaning |
|---|---|
| `not_configured` | env values missing, or a secret / service_role key was given |
| `invalid` | `errors` by field (`email`, `password`, `key`, `id`, `ids`, `data`, `published`, `position`, `file`) with a code: `required`, `type`, `size`, `format`, `unknown`, `rejected` |
| `invalid_credentials`, `email_not_confirmed` | sign-in only |
| `unauthenticated` | no session, or it ended: show the sign-in screen |
| `forbidden` | signed in but not an admin |
| `not_found` | the project no longer exists |
| `duplicate` | conflicting row or file |
| `rate_limited` | wait and retry |
| `not_set_up` | migration or bucket missing |
| `network` | no answer or timeout. A write may still have happened: reload with `getAll()` before retrying a create |
| `server` | anything else |

`reorderProjects` with an out-of-date list gives `invalid` with `errors.ids = 'rejected'`: reload.

Also exported: `isConfigured`, `createCms` (for tests), `SECTION_KEYS`, `MEDIA_TYPES` (use for the file input's `accept`), `MAX_MEDIA_BYTES`, `MAX_DATA_BYTES`.

### Session storage
Tokens are kept in `sessionStorage` (memory if blocked). The password is sent once and never stored.
- It survives a reload and ends when the tab closes, so a long-lived refresh token is not left on disk by choice of this client (a browser's tab restore may bring it back).
- A static site has no server to set httpOnly cookies, so any script running on this origin could read the tokens. Do not add third-party scripts to the page; sign out when done.
- The access token refreshes automatically; Supabase rotates the refresh token. A duplicated tab shares the token and one of the two may be asked to sign in again.
- `signOut()` always clears the browser. `network` or `server` means the server session may not have been revoked.

Hiding dashboard screens is cosmetic; the database rules are the protection.

## Tests
```bash
node --test supabase/tests/cms.test.mjs
# Fresh LOCAL database only:
psql -v ON_ERROR_STOP=1 -f supabase/tests/setup_supabase_roles.sql -f supabase/tests/cms_stubs.sql \
     -f supabase/migrations/20261130020000_portfolio_cms.sql
psql -v ON_ERROR_STOP=1 -f supabase/tests/cms.test.sql   # rolls itself back
```

## Handoff
- **Done:** migration, client, tests, this document.
- **Later front-end changes:** new project fields and sample import; then services and process replaced by education (`SECTION_SHAPES`, dashboard tab), new `experience` and `contact` fields. No SQL change. The dashboard was exercised in headless Chrome against a mocked Supabase, not the live one.
- **Checked:** `cms.test.mjs`, 23 tests at the time, mocked fetch. PostgreSQL 16 locally with stub `auth` / `storage` schemas: `cms.test.sql` (104 checks) on the CMS migration alone and on top of the first (live) migration; six deliberately weakened copies each made it fail. `oxlint` on the two JS files.
- **Not checked:** the live project; real PostgREST, Auth and Storage (including the 5 MB and file type enforcement, which the stubs do not do, and the error bodies the client maps); permission to create policies on `storage.objects` on the hosted project; CORS and `sessionStorage` in a browser; the client against a real server end to end.
- **Repo note:** applying all three migrations in order fails at `20261130010000_project_requests.sql` (the repo's copy of the first migration lacks a function it needs; see `04-backend.md`). The CMS migration does not depend on either.
- **Front end:** call `loadContent()` and provide the result through `ContentContext`; build the dashboard on the calls above.
- **Known limits:** replaced files stay in the bucket (delete in Storage); no edit history; two open dashboards overwrite each other (last save wins); no reset-to-default call (delete the row in the SQL Editor); no password reset or MFA screens.
- **Open questions:** should an empty published list show nothing instead of the defaults? Is a "remove file" action needed?

## Contact tickets
The contact section is a form. Each message becomes a row in `public.contact_tickets` with a random ticket id such as `T-3F9A0C71BD`. Nobody is emailed or notified: check the dashboard.

Files: `supabase/migrations/20261130030000_contact_tickets.sql`, `src/lib/tickets.js` (form), `src/admin/Messages.jsx`, `supabase/tests/contact_tickets.test.sql`.

**Apply (once, after the CMS migration):**
1. SQL Editor: `select to_regclass('public.contact_tickets');` must be `null`.
2. Paste the whole `20261130030000_contact_tickets.sql` and run it once (not `supabase db push`, see above). Until then the form says that messages cannot be received.
3. Send one message from the site, read it in the dashboard, then delete it.

**Read:** `/admin`, tab «الرسائل»: newest first (200 at a time, with a button for older ones), mark read or closed, reply through the email link, delete. Or in the SQL Editor:
```sql
select ticket, created_at, status, topic, name, email, message from public.contact_tickets order by created_at desc;
```

**Access:** visitors have no table access. They can only call `submit_ticket(p_name, p_email, p_topic, p_message, p_lang, p_website)`, which returns the ticket id. Admins read, delete and change `status` (`new`, `read`, `closed`); nobody inserts or rewrites messages through the API.

**Errors:** `22023` (message: the refused field, or `rejected` for a filled honeypot `p_website`), `PT429` (HTTP 429, rate limit).

**Limits** (constants at the top of the function): per sender, 3 per email address per hour, 5 per hour and 15 per day; 60 in total per hour and 300 in total per day; name 2 to 80 characters, message 10 to 2000, ASCII email addresses without `? & # % =` and similar. A sender is the `cf-connecting-ip` request header (one `/64` for IPv6), stored only as a salted SHA-256 hash in `sender_hash`; the salt is in `private.contact_salt`. There is no CAPTCHA, so someone with many addresses can still use up the global caps until the window passes. Counts come from stored rows, so deleting messages frees room. Messages hold personal data: delete the ones you no longer need.

**Check after applying:** send one message from the site, then `select sender_hash is not null from public.contact_tickets order by number desc limit 1;` should be `true`. If it is `false`, the header does not arrive and only the email and global limits apply.

**Local test** (fresh database): run `setup_supabase_roles.sql`, `cms_stubs.sql`, both migrations above, then `psql -v ON_ERROR_STOP=1 -f supabase/tests/contact_tickets.test.sql` (rolls itself back).
