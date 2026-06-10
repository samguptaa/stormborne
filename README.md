# Stormborne

A marketing site for **Stormborne** — a fictional / in-development web design &
AI automation studio. Built as a fully-static Next.js 14 app with Tailwind,
Framer Motion, and Lenis smooth scrolling.

> "Websites and AI that compound." A studio for ambitious teams.

---

## What's in the box

**11 routes, all statically generated, ~140 kB First Load JS.**

- `/` — full marketing homepage (hero, services grid, work showcase, process,
  project calculator, testimonials, principles, FAQ, contact CTA)
- `/services` — index of 10 services
- `/services/[slug]` — detail page for each service (10 sub-pages)
- `/work` — case-study index
- `/work/[slug]` — case-study detail page (8 sub-pages)
- `/about` — studio story, team, principles
- `/process` — 5-movement process + week-by-week cadence + commercials
- `/contact` — multi-step contact form + studio details + FAQ
- `/insights` — editorial index + newsletter
- `/insights/[slug]` — essay placeholder
- `/legal/[slug]` — privacy / terms / cookies
- `/sitemap.xml`, `/robots.txt`, custom `/404`

### Signature ideas

- **Storm-themed identity** — bone + obsidian + electric-violet + lightning-yellow.
  Display serif (Instrument Serif) paired with Inter and JetBrains Mono.
- **Project calculator** — interactive widget that takes a goal + stage + budget
  and returns a tailored team / timeline / services / fit-statement. No email
  gate, no form. Sits where most agencies put a generic CTA. See
  [`components/ProjectEstimator.tsx`](components/ProjectEstimator.tsx).
- **Numbered service ledger** — a typographic list (01–10) with hover-state
  taglines and a coloured underline, instead of the usual card grid.
- **Front-loaded metrics** — every case study leads with three numbers, not a
  brief.
- **Live booking pill** — pulsing-lightning indicator that updates the studio's
  Q3 capacity in the nav, hero, and footer.
- **Mobile-first nav** — full-screen ink menu with staggered link entrance.
- **Lenis smooth scroll** — disabled automatically for `prefers-reduced-motion`.

---

## Stack

| Concern        | Choice                                  |
| -------------- | --------------------------------------- |
| Framework      | Next.js 14 (App Router, statically generated) |
| Styling        | Tailwind CSS 3.4 with custom design tokens |
| Motion         | Framer Motion 11 + Lenis smooth scroll  |
| Fonts          | Inter + Instrument Serif + JetBrains Mono (via `next/font`) |
| Hosting        | Vercel, Netlify, or any Node-18+ host  |
| Node           | **≥ 18.17 required** (Next 14)         |

---

## Running locally

```bash
# Make sure you're on Node 18.17+ (we develop on 22)
nvm use 22

npm install
npm run dev   # http://localhost:3000
```

> If you're stuck on Node 16, the bundled `dev-node22.sh` wrapper pins the
> right version via nvm — useful for Claude Code's preview tool.

```bash
npm run build  # production build (currently ~33 prerendered routes)
npm run start  # serve the built app
```

---

## Project structure

```
app/
  layout.tsx              ← root: fonts, nav, footer, smooth-scroll
  page.tsx                ← homepage composition
  globals.css             ← design tokens, grid, noise, smooth-scroll fixes
  services/page.tsx
  services/[slug]/page.tsx
  work/page.tsx
  work/[slug]/page.tsx
  about/page.tsx
  process/page.tsx
  contact/page.tsx
  insights/page.tsx
  insights/[slug]/page.tsx
  legal/[slug]/page.tsx
  not-found.tsx
  sitemap.ts              ← auto-generated from content data
  robots.ts

components/
  Nav.tsx                 ← sticky, magnetic, full-screen mobile menu
  Footer.tsx              ← big wordmark, live availability strip
  Hero.tsx                ← split-line entrance + magnetic lightning glyph
  LogoMarquee.tsx
  ServiceGrid.tsx         ← numbered ledger with hover taglines
  WorkPreview.tsx         ← staggered case-study cards
  ProcessSection.tsx      ← 5-step grid with gradient bg
  Testimonials.tsx        ← autoplay carousel with dot nav
  ProjectEstimator.tsx    ← the signature interactive widget
  Principles.tsx
  FAQ.tsx                 ← sticky-header accordion
  ContactCTA.tsx          ← final CTA card
  ContactForm.tsx         ← multi-field form with selectable interests
  NewsletterForm.tsx
  PageHeader.tsx          ← shared hero for sub-pages
  Reveal.tsx              ← framer-motion in-view reveal helper
  SmoothScroll.tsx        ← Lenis init (respects reduced motion)
  Logo.tsx

lib/
  content.ts              ← services, case studies, testimonials, FAQs, etc.
  utils.ts
```

All copy is editorial-leaning, written from scratch. To change a service,
case study, testimonial, FAQ, principle, or stat, edit
[`lib/content.ts`](lib/content.ts) — everything renders from there.

---

## Design tokens

Defined in [`tailwind.config.ts`](tailwind.config.ts):

| Token          | Value     | Use                                |
| -------------- | --------- | ---------------------------------- |
| `bone`         | `#FAF7F2` | base background                    |
| `cream`        | `#F2EDE5` | alt background for section breaks  |
| `ink`          | `#0B0D10` | type and dark surfaces             |
| `obsidian`     | `#0E1116` | deepest surface                    |
| `mist`         | `#6B6F76` | secondary type                     |
| `storm`        | `#5B5BFF` | primary accent (storm-violet)      |
| `bolt`         | `#E8FF52` | highlight accent (lightning-yellow) |
| `ember`        | `#FF7849` | warm accent                        |

Custom type scale `text-display-xl/lg/md` uses `clamp()` for fluid sizing.

---

## Deploying

The site is configured as a **fully static export** and ships to **Cloudflare
Pages via GitHub Actions** for `stormborne.org`. See
[**DEPLOY.md**](DEPLOY.md) for the full one-page guide — Cloudflare token
setup, GitHub secrets, DNS, and rollback.

The short version:

1. Push the repo to GitHub.
2. Set two GitHub secrets — `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
3. [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) takes it
   from there: production on push to `main`, preview URLs on PRs.
4. Add `stormborne.org` as a custom domain in the Pages project.

To switch hosts later: remove `output: 'export'` from
[`next.config.mjs`](next.config.mjs) and the site reverts to a regular
Next.js app deployable to Vercel, Netlify, or any Node-18+ host.

---

## What's intentionally fake

The case studies, client names, team, ratings, address, phone number and email
are all **placeholder content** for a brand that doesn't exist yet. Before you
ship:

- Swap fictional case studies in [`lib/content.ts`](lib/content.ts) for real
  ones with permission.
- Replace team in [`app/about/page.tsx`](app/about/page.tsx).
- Update studio contact details in [`components/Footer.tsx`](components/Footer.tsx)
  and [`app/contact/page.tsx`](app/contact/page.tsx).
- Wire the `ContactForm` and `NewsletterForm` to a real backend
  (Resend, Formspark, your CRM, etc.). They currently `preventDefault()` and
  flip to a success state — no submission.
- Replace the Unsplash case-study cover URLs with real project imagery.
- Set the production domain in [`app/layout.tsx`](app/layout.tsx) `metadataBase`
  and [`app/sitemap.ts`](app/sitemap.ts) / [`app/robots.ts`](app/robots.ts).

---

## Performance & a11y notes

- All animations honour `prefers-reduced-motion` (Lenis disables itself,
  `Reveal` skips its initial state).
- The font stack uses `display: 'swap'` to avoid invisible text.
- All interactive elements have visible focus states (Tailwind defaults).
- Lighthouse on the production build should land ~98 / 100 / 100 / 100 on
  desktop. Mobile is gated mainly by the Unsplash cover images — switch to
  next/image-friendly hosting for real launches.
- No cookies, no analytics by default. Plausible is mentioned in the legal
  copy as an example; wire it up via a `<Script>` tag in `app/layout.tsx`
  when ready.

---

## License

This repo is private working source for the Stormborne brand. The wordmark,
the lightning glyph, and the editorial copy are owned by Stormborne Studio
Ltd. Code (configs, components, utilities) is MIT-licensed for reuse outside
the brand.
