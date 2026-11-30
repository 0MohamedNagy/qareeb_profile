# Qareeb company website

## What this is (from the owner, 2026-11-30 02:09 — replaces every earlier product definition)
- **Qareeb is a software company.** It turns a client's idea into a product: mobile apps, websites,
  dashboards and admin panels, SaaS, management systems. It serves all industries; the core is technology.
  Agriculture is one industry it has experience in.
- The page is the company website. The visitor is a prospective client.
- Primary goal: the visitor sends a **project request**. It becomes a ticket with a reference number in
  Supabase and notifies the team by email.
- Projects section: an interactive **demo for every product type and service**, clearly marked as examples.
  No real client names, portfolio claims or numbers.
- The live page stays as it is until the new one passes QA; then push to main.
- Everything about a "local services platform", provider registration, or sector marketplaces is obsolete.
  docs/team/01..10 describe that old direction; use docs/team/11-company-brief.md and newer.

## Rules for everyone
- Arabic (Egyptian), RTL, mobile first.
- No invented facts: no statistics, testimonials, partner names, prices, launch dates, coverage areas,
  or "live" feeds unless the owner supplied them. List anything missing under "Open questions".
- Stack: React 19 + Vite, plain CSS. Add a dependency only with a written reason.
- Follow .claude/skills/team-handoff/SKILL.md.
- Only the lead commits and pushes.

## Owner feedback, 2026-11-30 (overrides earlier decisions and docs)
- The whole page must feel interactive: animations, transitions and scroll-driven animation.
- Carefully chosen copy with clear titles and subtitles. Do not write "مطاعم وأكل" or similar loose wording.
- No talk about pricing, free vs paid, monthly subscriptions, "we plan to" or "not announced yet". Remove the plans section.
- Remove WhatsApp completely: no links, buttons, mentions or the phone number.
- A visitor who wants a project sends a request through the form to Supabase. It becomes a ticket with a
  reference number, and email notification is sent through a Supabase function. The team's receiving
  address and the email service key are secrets the owner configures; never hard-code them.

## Approved visual direction, 2026-11-30 01:56 (overrides earlier design docs)
- Liquid glass, as in docs/team/reference-glass.html (prototype; the owner likes this direction).
- Use the existing Qareeb logo from src/assets. No new logo.
- A complete brand and design system: colors, type, spacing, sizes, radius, glass materials, motion,
  cards and components, documented in docs/design-system.md and implemented as tokens and components.
- Demos (phone, browser, dashboard) are working: several screens that the visitor taps through.
  Demo content is clearly marked as an example; no invented business names, ratings or prices.
- Scroll-driven and card animation; everything reacts to the user.
- Sections presenting the company's services, each with a large interactive card and its demo.
- Keep text readable on glass (WCAG AA), reduce blur work on phones, honour reduced motion and reduced transparency.
- Release: push to main after QA.

## Delegation, 2026-11-30 02:05
- The owner asked the lead to manage product, design and delivery and make the calls ("you have freedom").
- Under that delegation the liquid-glass identity in docs/design-system.md is the approved one.
