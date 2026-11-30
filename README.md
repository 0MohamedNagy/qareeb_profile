# محمد ناجي · Mohamed Nagy

Personal portfolio: a home page, a project list and a page per project; Arabic (RTL, default) and
English, light and dark. React 19, Vite, plain CSS.

## Run

```bash
npm install
npm run dev       # local server
npm run build     # output in dist/
npm run lint
node --test supabase/tests/*.mjs
npm run preview   # serve dist/
```

## Content

The site text is in `src/content/portfolio.js`. Empty values render nothing: `email`, `linkedin`
and `photo` appear once filled in (without a photo the about section draws a monogram). An empty
`services` or `process` list hides that section.

`projects` holds six **sample concept apps**: invented names and sample data, each labelled
"نموذج تصوّري / Concept". They show until a project is published from the dashboard, or can be
hidden (`projectsText.showSamples`).

Components read content only through `useContent()` (`src/content/context.js`). Its default is
`portfolio.js`; to supply other data, wrap `<App />` in `<ContentContext value={...}>` with the same
shape (every export of `portfolio.js`).

Optional fields:

| Where | Field |
| --- | --- |
| `profile` | `photo` (image URL), shown in the framed portrait |
| `about.<lang>.points[]`, `services[]` | `icon` (image URL) |
| `skills[].items[]` | a name, or `{ name, icon }` |
| `projects[]` | `id`, `slug`, `concept`, `accent`, `demo`, `screens`, `ar`, `en`, `stack`, `icon`, `cover`, `links` (see `docs/team/13-cms.md`) |

Images must be `https://`, `http://`, `data:image/` or a path starting with `/`; links must be
`http(s)`. Anything else is ignored.

`index.html` repeats the Arabic title, description and GitHub link for search engines, link previews
and visitors without JavaScript. Update it when those change.

The page shows `portfolio.js` at once, then swaps in anything saved from the dashboard (`src/Root.jsx`).

## Dashboard

`/admin` edits every section, the projects and the images (Arabic interface). It is a separate chunk
that visitors never download. It needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (public key
only) and the one-time Supabase setup in `docs/team/13-cms.md`; accounts are created in Supabase,
there is no sign-up. The database rules, not the interface, decide who may write.

- Each tab saves on its own; unsaved changes are marked and the browser warns before leaving.
- New projects start as drafts. Publishing needs a title in both languages.

## Pages

`/`, `/projects` and `/projects/<slug>`. `src/lib/router.js` handles links, back/forward and scroll
position; `vercel.json` makes these paths and `/admin` load directly in production (the Vite dev and
preview servers already do). Add any new route in both places.

## Dependencies

Each large one is a separate chunk, requested only where it is used (sizes are gzipped).

- `react`, `react-dom`
- `lenis` (about 6 kB): smooth mouse-wheel scrolling, which CSS `scroll-behavior` cannot do. It moves
  the native scroll position, so sticky sections and scroll effects keep working. Not loaded under
  reduced motion.
- `gsap` with ScrollTrigger (about 45 kB): ties the sideways "how I work" row to the scroll, including
  recalculation on resize. Loaded only on wide, tall screens with motion allowed; otherwise the steps
  stack. GSAP has its own no-charge licence (not MIT): https://gsap.com/standard-license
- `three` (about 143 kB): the 3D hero object, built from primitives (`src/lib/hero3d.js`). Loaded after
  the first paint; skipped under reduced motion, data saving or without WebGL 2, where a CSS version
  shows. This chunk is why `chunkSizeWarningLimit` is raised in `vite.config.js`.

## Layout

- `src/pages/` home, project list, case study, not found
- `src/components/` sections and shared parts
- `src/prototypes/` the six built-in interactive phone apps (one chunk)
- `src/admin/` the dashboard; its wording is in `strings.js`
- `src/content/` text and the content context
- `src/lib/` routing, motion, smooth scrolling, 3D object, language and theme, URL checks
- `src/styles/` `tokens.css` (colours, type scale, spacing), `base.css`, `chrome.css`, `hero.css`,
  `sections.css`, `work.css`
- `public/` favicon and touch icon

`src/lib/registrations.js`, `src/lib/requests.js` (imported by a test in `supabase/`) and the older
docs remain from the previous site and are not used by the page.

## Deploy

Vercel builds `main`; a push to `main` goes to production.
