# Albina — interactive website concept

A presentation concept for **Albina** (CONTINENTAL Grupa, Sarajevo): a bilingual, motion-led brand website built around the proposed new packaging.

> **Status: design concept for client review.** The website and the packaging artwork are proposals, not approved production material. Do not deploy publicly or replace albina.ba without written authorisation. Search indexing is disabled (`robots: noindex` + `X-Robots-Tag`).

![Hero, 1440 px](docs/screenshots/1440-home-hero.jpg)

## What is in the demo

| Scene | Component | Notes |
| --- | --- | --- |
| Branded intro | `components/motion/Intro.tsx` | ≈1.8 s, first homepage visit per session only; skipped with reduced motion |
| Navigation | `components/layout/Header.tsx`, `MobileMenu.tsx` | Ink colour follows the section beneath (`data-nav`), hides while scrolling down, full-screen mobile menu |
| Hero | `components/home/Hero.tsx` | Orange can over oversized type, layered fruit, pointer parallax, scroll separation |
| Flavour sequence | `components/home/FlavourExperience.tsx` | Pinned, scroll-scrubbed GSAP timeline through six 330 ml flavours, with label snapping and an accessible flavour index |
| Brand wall | `components/home/BrandWall.tsx` | The official logo with the full range drifting past in parallax columns |
| Brand story | `components/home/BrandStory.tsx` | Authentic albina.ba text, values, origin (Sarajevo, 2019) |
| Product families | `components/home/ProductFamilies.tsx` | Fanned cans, carton skyline, tumbling Junior packs |
| Explorer | `components/home/ProductExplorer.tsx` | Filterable wall of flavour blocks (All / 330 ml / 1 L / Junior / Bitter Soda), deep-linkable with `?family=` |
| Bitter Soda | `components/home/BitterSoda.tsx` | Deep red, ivory type, silver and cream bubbles |
| Business | `components/home/Distribution.tsx` | Official partner copy, aluminium-can benefits, enquiry by e-mail |
| Footer | `components/layout/Footer.tsx` | Closing statement, contact, socials, product parade |
| Product pages | `app/[locale]/products/[slug]` | 17 static pages per locale with verified data, other formats, related products |

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP 3.13 + ScrollTrigger + `@gsap/react` · Lenis 1.3 · next-intl 4 · Playwright.

No database, authentication, forms backend or commerce. Product data lives in `src/data/products.ts`; copy lives in `src/messages/{bs,en}.json`.

## Routes

| Bosnian (default) | English |
| --- | --- |
| `/bs` | `/en` |
| `/bs/proizvodi` | `/en/products` |
| `/bs/proizvodi/[slug]` | `/en/products/[slug]` |
| `/bs/o-nama` | `/en/about` |
| `/bs/partneri` | `/en/partners` |
| `/bs/kontakt` | `/en/contact` |

`/` redirects to the visitor's browser language when it is supported, otherwise to `/bs`. Slugs are shared across locales (e.g. `orange-330ml`, `apple-100-1l`, `junior-peach-200ml`) so the language switcher always lands on the same product.

**Arabic later:** add `"ar"` to `locales` in `src/i18n/routing.ts`, add `src/messages/ar.json` and localised pathnames. The root layout already sets `dir` from `localeDirection()`. No Arabic copy is included.

## Development

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run lint && npm run typecheck
```

```bash
npm run build && npm run start
```

### Tests

The tests run against a production server on port 3200 (started automatically if none is running).

```bash
npm run build
```

```bash
npm run test:e2e
```

If Playwright's own browser is not installed, point it at any Chromium: `PW_CHROMIUM=/path/to/chrome npm run test:e2e`.

Coverage: all 12 localised routes, 404s, all 17 product pages and their barcodes, language switching on a product page, explorer filters and deep links, the flavour index, the reduced-motion fallback, the mobile menu, and no horizontal overflow at 375, 390, 768, 1024, 1440 and 1920 px.

### Visual QA scripts

```bash
node scripts/screens.mjs http://localhost:3200
```

Also: `scripts/shots.mjs` (scroll-through contact sheets), `scripts/fx-frames.mjs` (flavour sequence mid-transition frames), `scripts/check-modes.mjs` (intro, reduced motion, no JavaScript), `scripts/og.mjs` (Open Graph image from the live hero).

## Deployment (Vercel)

The project is ready for Vercel with zero configuration beyond `vercel.json` (long-lived caching for `/assets`, `noindex` headers). Set `NEXT_PUBLIC_SITE_URL` to the preview URL so Open Graph URLs resolve. **Deploy only to a private or password-protected preview until Albina authorises publication.**

## Motion, accessibility and performance

- Content is fully rendered on the server. Without JavaScript, or with `prefers-reduced-motion`, the flavour sequence becomes six stacked full-height panels, Lenis is off and nothing is hidden.
- Animations use transforms and opacity, are created inside `useGSAP`/`gsap.matchMedia` and are reverted on unmount and breakpoint change.
- The hero can is preloaded (`priority`); other product art is lazy-loaded and served as AVIF/WebP by `next/image`.
- Skip link, visible focus rings, real buttons for the flavour index and filters, `aria-current`/`aria-pressed` state, Escape closes the menu.

## Documentation

- [docs/ASSETS.md](docs/ASSETS.md) — where every asset came from and how it was made
- [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) — colour, type, illustration and motion rules
- [docs/CLIENT-APPROVALS.md](docs/CLIENT-APPROVALS.md) — unverified content and decisions Albina must approve
- [docs/screenshots/](docs/screenshots/) — desktop and mobile captures
