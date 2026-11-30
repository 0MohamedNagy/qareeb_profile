# محمد ناجي · Mohamed Nagy

Personal portfolio: one page, Arabic (RTL, default) and English, light and dark. React 19, Vite, plain CSS.

## Run

```bash
npm install
npm run dev       # local server
npm run build     # output in dist/
npm run lint
npm run preview   # serve dist/
```

## Content

The site text is in `src/content/portfolio.js`. Empty values render nothing: `email`, `linkedin`
and `photo` appear once filled in, and while `projects` is empty the work section shows its empty state.

Components read content only through `useContent()` (`src/content/context.js`). Its default is
`portfolio.js`; to supply other data, wrap `<App />` in `<ContentContext value={...}>` with the same
shape (every export of `portfolio.js`).

Optional fields:

| Where | Field |
| --- | --- |
| `profile` | `photo` (image URL), shown in the hero and the about section |
| `about.<lang>.points[]` | `icon` (image URL) |
| `skills[].items[]` | a name, or `{ name, icon }` |
| `projects[]` | `id`, `ar`, `en`, `stack`, `icon`, `cover` (image URL), `links: [{ label, url }]` |

Images must be `https://`, `http://`, `data:image/` or a path starting with `/`; links must be
`http(s)`. Anything else is ignored. A project without a cover gets generated abstract art.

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
- `vercel.json` makes `/admin` load directly in production (the Vite dev and preview servers already do).

## Dependencies

- `react`, `react-dom`
- `lenis`: smooth mouse-wheel scrolling, which CSS `scroll-behavior` cannot do. It moves the native
  scroll position, so sticky sections and scroll effects keep working. It is loaded as a separate
  chunk (about 6 kB gzipped) and not at all when the visitor asks for reduced motion.

## Layout

- `src/components/` page sections
- `src/admin/` the dashboard; its wording is in `strings.js`
- `src/content/` text and the content context
- `src/lib/` motion, smooth scrolling, language and theme, URL checks
- `src/styles/` `tokens.css` (colours, type, spacing), `base.css`, `chrome.css`, `hero.css`, `sections.css`
- `public/` favicon and touch icon

`src/lib/registrations.js`, `src/lib/requests.js` (imported by a test in `supabase/`) and the older
docs remain from the previous site and are not used by the page.

## Deploy

Vercel builds `main`; a push to `main` goes to production.
