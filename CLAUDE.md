# Mohamed Nagy portfolio

## What this is (from the owner, 2026-11-30 02:46 — replaces every earlier product definition, brand and visual direction)
- The personal portfolio of **محمد ناجي / Mohamed Nagy**, Senior Software Engineer (positioning, work history and years: see the latest owner feedback).
- Arabic (RTL, default) and English (LTR) with a switch.
- All text comes from `src/content/portfolio.js`. Do not add facts. Empty values render nothing.
- This repo is public. Add nothing from private repositories or client work without the owner's approval.
- The Qareeb name, logo, liquid-glass identity, company content and project-request UI leave the site. `supabase/` stays untouched.

## Design direction
- A high-end developer portfolio experience: smooth scroll, entrance sequence, header that turns into a floating pill,
  alternating light and dark sections, theme toggle, an interactive 3D hero object, scroll-driven and pinned sections,
  marquees, scroll-progress back-to-top.
- Our own identity: **do not copy** any reference site's layout compositions, colors, hero object, code, text or images.
- Cobalt and amber on warm paper and deep navy; Space Grotesk + IBM Plex Sans Arabic; the hero object is an exploded
  stack of 3D phone screens that reacts to pointer and scroll; original abstract art on project cards.

## Rules
- Mobile first, WCAG AA, honour reduced motion, no horizontal scroll at 360px.
- React 19 + Vite, plain CSS. A dependency needs a written reason in README.
- Only the lead commits and pushes. Work goes to branch `redesign`; `main` changes only after the owner approves.

## Owner feedback, 2026-11-30 08:46 (overrides anything above that conflicts)
- Sizes feel unnatural and text is far too big. Use a restrained type scale; the first screen must fit a 1366x700 laptop.
- Much more content, and the experience must be much closer in richness to the portfolio he sent.
- Include sample projects, each with a nice tappable prototype. Every sample project carries a visible
  "نموذج تصوّري / Concept" label; no invented client names, metrics, ratings or store links.
- Motion and 3D libraries are welcome (GSAP/ScrollTrigger, Three.js, Lenis); write the reason in README.

## Owner feedback, 2026-11-30 12:11 (overrides the design direction above)
- The owner says the reference portfolio belongs to his friend and colleague, who agrees to the design being matched.
  Match its layout, type scale, section order and motion behaviour on all screen sizes (spec comes from the lead).
- Colors remain ours. Never take the friend's text, personal history, projects, photos, logos or code.
- Missing owner data is filled with clearly marked placeholders ("مثال / Example"), editable from the dashboard.

## Owner feedback, 2026-11-30 12:56
- Add icons throughout; the desktop design must react to the mouse; add background animation; fix copy problems.
- Publish finished changes right away: the lead pushes to `main` after checks (this replaces the earlier "main only after approval").

## Owner feedback, 2026-11-30 14:16
- About must use its whole width, with organised creative content.
- Skills: a static grid with clear icons; no marquee and no "pause motion" button.
- Experience lists AmanX, Cartly (cartly.sa) and The Tailor Web Development (6th of October City), with logos. The Tailor is listed like any other company: never call it his first.
- No GitHub link on the page; contact is a form that sends him a ticket.

## Owner feedback, 2026-11-30 14:52 (overrides anything above that conflicts)
- Present him as a Senior Software Engineer who can deliver mobile apps, websites, dashboards, backends and complete systems, in a company voice.
- Current work, in parallel: AmanX (full-time, Senior Mobile Application Developer and Mobile Team Lead) and Cartly (part-time, Senior Mobile Application Developer). Say "Cartly", never "Wazin". Describe each job on its own.
- Prefer not to mention years of experience.
- Add real projects that have information and pictures, with demos.

## Owner feedback, 2026-11-30 15:08 and 15:18 (overrides anything above that conflicts)
- Sections should be interactive and carry an idea, not only content.
- App, website and system demos must look like production-ready work by a UI/UX designer: realistic invented names,
  real design, animation, clear flows. No "example / sample / مثال / تجريبي" wording or badges on them.
- They are shown as our own designs. Never present them as client or delivered work, and give them no user numbers,
  ratings, testimonials or store links. Real projects use real pictures and facts from the owner.

## Owner decision, 2026-11-30 16:18 (approved all of the lead's proposals; overrides older text above that conflicts)
- Page order: hero, work, services, how we work, experience (education as a line), skills, contact.
- Company voice ("we") everywhere except experience. The hero's biggest line is the headline, the name above it.
- One title and one line per section; the rest appears through interaction.
- Motion: short entrance without a curtain, headings arrive line by line (never split Arabic letters),
  one main movement per screen, card-to-page transition, "how we work" follows the scroll where it fits.

## Owner, 2026-11-30 18:45
- Hawaliik (حواليك) is a real app: the owner says he built the whole mobile app, and asked for it as a
  large project card like AmanX Executive, with screens from the design files he sent. Do not claim he
  designed it, and add no stack, store link or numbers he has not given.

## Owner, 2026-11-30 18:55
- The large project cards sit side by side in a slider that swipes and moves on by itself with a smooth
  transition (not stacked).

## Owner, 2026-11-30 19:02
- The Hawaliik case page is interactive, built from his designs (`src/prototypes/hawaliik/`), using Motion.
  Keep it faithful to the designs. It must never take real sign-in details or send anything. The
  Woolmark mark in the designs is left out.

## Owner, 2026-11-30 20:35 (hosting)
- The site moves to the owner's Hostinger VPS at https://hawy.tech. A push to `main` reaches it by itself
  (`deploy/`). A change to headers or routes in `vercel.json` must also be made in `deploy/` and applied on
  the server by hand.
