# قريب Qareeb

Landing page where service providers register. React 19, Vite, plain CSS. Arabic (Egyptian), RTL.

## Run

```bash
npm install
npm run dev       # local server
npm run build     # output in dist/
npm run lint
npm run preview   # serve dist/
```

## Registration (Supabase)

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`): in `.env.local`
locally, and in Vercel for production. Use only the public anon / publishable key. The values are
read at build time, so redeploy after changing them. Database setup steps are in
`docs/team/04-backend.md`.

Without the two values the page still works: the form is replaced by a notice with a WhatsApp link.

## Deploy

Vercel builds `main`; a push to `main` goes to production.

## Layout

- `src/components/` page sections and the form
- `src/lib/registrations.js` data client; `src/lib/whatsapp.js` WhatsApp links
- `src/data/categories.js` sector list
- `src/styles/` `tokens.css` (design values) and `app.css`
- `docs/team/` product, UX, design and engineering notes
