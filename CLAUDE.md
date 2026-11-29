# Qareeb landing page

## Product decisions (from the owner, 2026-11-30)
- Qareeb is a unified local services platform. Agriculture is one sector inside it, not the whole identity.
- Primary goal of the page: service providers register. Secondary contact: WhatsApp 201017400508.
- Registrations are stored in Supabase. The owner creates the Supabase project and sets the keys.
- Hosting: Vercel (https://qareeb-profile.vercel.app). A push to main deploys to production.

## Rules for everyone
- Arabic (Egyptian), RTL, mobile first.
- No invented facts: no statistics, testimonials, partner names, prices, launch dates, coverage areas,
  or "live" feeds unless the owner supplied them. List anything missing under "Open questions".
- Stack: React 19 + Vite, plain CSS. Add a dependency only with a written reason.
- Follow .claude/skills/team-handoff/SKILL.md.
- Only the lead commits and pushes.
