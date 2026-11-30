# محمد ناجي · Mohamed Nagy

Personal portfolio: a home page, a project list and a page per project; Arabic (RTL, default) and
English, light and dark. React 19, Vite, plain CSS.

## Run

```bash
npm install
npm run dev       # local server
npm run build     # output in dist/
npm run lint
npm test          # node --test supabase/tests/*.test.mjs
npm run preview   # serve dist/
```

## Content

The site text is in `src/content/portfolio.js`. Empty values render nothing: `email`, `linkedin`,
`photo` and `contact.<lang>.availability` (a badge) appear once filled in; without a photo the hero
frame shows a monogram. An empty `education` list hides the study line in the experience section.

The home page order is: hero, projects, services, how we work, experience (with the study line), skills,
contact, footer. Pictures of the Gomla demos on the home page live in `public/work/wholesale/`; retake them
when those demos change.

`projects` holds two real apps (AmanX Executive, which the owner designed and built, with screenshots and a
live demo; and Hawaliik, whose mobile app he built, with screens from its designs: its case page runs an interactive version built from those designs, whose prices,
ratings and reviews are the designs' sample figures) and six interactive designs of our own with invented names (`concept: true`; the section says they are our
designs, not client work). Bundled projects show until one is published from the dashboard; the designs can be
hidden (`projectsText.showSamples`). A live demo runs only from an origin listed in `src/lib/embed.js` and in
the `frame-src` rule of `vercel.json`.

Components read content only through `useContent()` (`src/content/context.js`). Its default is
`portfolio.js`; to supply other data, wrap `<App />` in `<ContentContext value={...}>` with the same
shape (every export of `portfolio.js`).

Optional fields:

| Where | Field |
| --- | --- |
| `profile` | `photo` (image URL), the portrait on the first screen (cropped to 3:4) |
| `about.<lang>.points[]` | `icon` (image URL) |
| `education[]` | `{ example, ar: { degree, school, years, note }, en }` |
| `experience[]` | `logo` (image URL; else the company initial), `<lang>.type` (small chip) |
| `contact.<lang>` | `availability` |
| `skills[].items[]` | a name, or `{ name, icon }` |
| `projects[]` | `id`, `slug`, `concept`, `accent`, `demo`, `screens`, `ar`, `en`, `stack`, `icon`, `cover`, `links` (see `docs/team/13-cms.md`) |

Images must be `https://`, `http://`, `data:image/` or a path starting with `/`; links must be
`http(s)`. Anything else is ignored.

The titles, descriptions and preview images of search results and shared links come from `portfolio.js`:
`scripts/meta.js` words them (the app uses it too), and the build (`scripts/seo-plugin.js`) writes them into
`index.html`, one HTML file per bundled project (`projects/<slug>/index.html`), `app.html` (for projects added
from the dashboard) and `sitemap.xml`. A project with its own screens needs a 1200x630
`public/work/<slug>/share.jpg`; without one its link shows `og.jpg`. The build also adds the email and
LinkedIn links to the no-JavaScript message.

The page shows `portfolio.js` at once, then swaps in anything saved from the dashboard (`src/Root.jsx`).

## Dashboard

`/admin` edits every section, the projects and the images (Arabic interface). It is a separate chunk
that visitors never download. It needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (public key
only) and the one-time Supabase setup in `docs/team/13-cms.md`; accounts are created in Supabase,
there is no sign-up. The database rules, not the interface, decide who may write.

- Each tab saves on its own; unsaved changes are marked and the browser warns before leaving.
- New projects start as drafts. Publishing needs a title in both languages.

The contact section is a form that stores each message as a ticket, read in the dashboard (see
"Contact tickets" in `docs/team/13-cms.md`).

## Pages

`/`, `/projects` and `/projects/<slug>`. `src/lib/router.js` handles links, back/forward and scroll
position; `vercel.json` makes these paths and `/admin` load directly in production (the Vite dev and
preview servers already do). Add any new route in both places.

## Dependencies

Each large one is a separate chunk, requested only where it is used (sizes are gzipped).

- `react`, `react-dom`
- `simple-icons`: the real brand marks (Flutter, Dart, Firebase and others) on the skills and
  stack items, rather than redrawn or copied logos. Only the marks imported in `src/lib/brands.js` are
  bundled. The package is CC0 1.0; marks it lists under another licence (Android, Git) are not used.
  Every mark remains a trademark of its owner and is shown only to name that technology.
- `lenis` (about 6 kB): smooth mouse-wheel scrolling, which CSS `scroll-behavior` cannot do. It moves
  the native scroll position, so sticky sections and scroll effects keep working. Not loaded under
  reduced motion.
- `motion` and `@fontsource/poppins` (about 60 kB of script): used only by the interactive Hawaliik demo
  (`src/prototypes/hawaliik/`). Motion gives it what an app needs and CSS alone does not: screens that
  leave as the next arrives, sheets and stories that can be pulled closed, swipes and springs. Poppins
  is the app design's own font. Both are in the demo's separate chunk, loaded when that demo opens.

The project slider moves its row with one CSS transform and reads swipes with pointer and wheel
events (`src/lib/swipe.js`), so it needs no carousel library.

The wireframe solid behind the portrait is drawn on a 2D canvas (`src/lib/polyhedron.js`), "how we
work" is held with CSS `position: sticky` plus one scroll listener (`src/lib/hold.js`), a project card
grows into its page with the browser's View Transitions where supported, and section backgrounds and mouse
effects are plain canvas and CSS on one shared frame loop, so the site itself needs no 3D or animation library. Line
icons are drawn for this site (`src/components/Icon.jsx`).

Fonts are self-hosted through the `@fontsource` packages (all SIL Open Font License), so the page does not
depend on a third-party font server (Poppins is only for the Hawaliik demo, above): Manrope for Latin, Alexandria for Arabic headings and IBM Plex Sans
Arabic for Arabic text.

## Icons

An icon uploaded in the dashboard comes first, then the brand mark, then a line icon chosen from the
text (`src/lib/iconFor.js`).

## Motion

With a mouse (and no reduced motion) there is also a cursor ring, magnetic buttons, tilting cards, a
spotlight per section and parallax on the first screen; the native cursor stays. Touch screens get
lighter backgrounds and none of the mouse effects.

Reduced motion turns off the entrance, smooth scrolling and every transition; "how we work" is no
longer held (nor on screens too short for it) and the wireframe and section backgrounds are still frames.

## Layout

- `src/pages/` home, project list, case study, not found
- `src/components/` sections and shared parts
- `src/prototypes/` the six built-in interactive phone apps (one chunk)
- `src/admin/` the dashboard; its wording is in `strings.js`
- `src/content/` text and the content context
- `src/lib/` routing, motion, smooth scrolling, mouse effects, canvas drawings, icons, heading fit, language and theme, URL checks
- `src/styles/` `tokens.css` (colours, type scale, spacing), `base.css`, `chrome.css`, `hero.css`,
  `sections.css`, `contact.css`, `work.css`, `effects.css`
- `public/` icons, portrait, share image, `robots.txt`, `sitemap.xml`, `404.html` and the pre-paint script

`src/lib/registrations.js`, `src/lib/requests.js` (imported by a test in `supabase/`) and the older
docs remain from the previous site and are not used by the page.

## Production notes
- Security headers (including a Content-Security-Policy) are in `vercel.json` and, for the server, in
  `deploy/nginx-headers.conf` (applied by hand, see `deploy/README.md`). A new Supabase project or any
  third-party script needs its address added there; inline scripts are blocked.
- The site address is written in `scripts/meta.js`, `index.html` (structured data), `public/robots.txt` and
  `deploy/`; change them together with the domain.
- `public/og.jpg`, `public/avatar.webp` and `public/portrait.webp` are made from the same photo. The dashboard
  changes only the large portrait, which should be a transparent cut-out. `portrait-400.webp`, `-600` and
  `-800` are smaller copies of the bundled one (listed in `scripts/meta.js`): remake them when it changes.

## Deploy

`https://hawy.tech` runs on the owner's VPS, which pulls `main` every two minutes, checks and builds it and
publishes it (`deploy/`). GitHub Actions runs the same checks on pushes and pull requests. Vercel also still
builds `main`, and sends `qareeb-profile.vercel.app` to `hawy.tech`.
