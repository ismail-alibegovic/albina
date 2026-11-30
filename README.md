# Albina — interactive website concept

A presentation concept for **Albina** (CONTINENTAL Grupa, Sarajevo): a bilingual, motion-led brand website built around the proposed new packaging.

> **Status: design concept for client review.** The website and the packaging artwork are proposals, not approved production material. Do not deploy publicly or replace albina.ba without written authorisation. Search indexing is disabled (`robots: noindex` + `X-Robots-Tag`).

![Homepage hero, 1440 px](docs/screenshots/1440-home-1-hero.jpg)

## What is in the demo

The homepage has five parts, in this order:

| Part | Component | Notes |
| --- | --- | --- |
| Hero | `components/home/Hero.tsx` | "SVIJET PUN OKUSA." / "A world of flavour.", orange can beside the headline, primary CTA straight to the catalogue, secondary link for business partners. Side-by-side from 1024 px, stacked below. Very gentle pointer parallax on desktop only |
| Flavour sequence | `components/home/FlavourExperience.tsx` | **≥ 1024 px:** pinned, scroll-scrubbed hand-over of one can at a time through six 330 ml flavours (≈ 3.2 screens of scroll). Labelled flavour index with large targets, "Skip to the range" link. No snapping while a flavour is on screen; a stop in the middle of a hand-over completes it in the scroll direction. **< 1024 px:** horizontal swipe slider with name, prev/next and an index |
| Find your Albina | `components/home/ProductGroups.tsx` | 2 × 2 entries (330 ml cans, 1 L cartons, Junior 200 ml, Bitter Soda) linking to the matching catalogue filter or product |
| Brand note | `components/home/BrandStory.tsx` | One verified paragraph and a link to About |
| Business | `components/home/BusinessCta.tsx` | Dark green; e-mail enquiry and link to the partnerships page |

Other pages: catalogue with URL-kept filters (`components/products/Catalog.tsx`), 17 product pages per language, About, Partnerships, Contact. The intro (`components/motion/Intro.tsx`) lasts ≈1 s, runs once per session, and is removed by an inline script after 1.8 s even if JavaScript bundles fail.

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

`/` redirects to the visitor's browser language when it is supported, otherwise to `/bs`. Catalogue filters live in the query string: `/bs/proizvodi?family=can|carton|junior|soda`. Slugs are shared across locales (e.g. `orange-330ml`, `apple-100-1l`, `junior-peach-200ml`) so the language switcher always lands on the same product.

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

Coverage: all 12 localised routes with canonical/hreflang/noindex/OG checks, robots.txt and sitemap.xml, 404s, all 17 product pages and their barcodes, Bosnian titles and consistent classification, no doubled volume labels, language switching (on a product page and inside the pinned sequence), catalogue filters in the URL and deep links from the homepage, back from a product to the same filter and scroll position, browser Back/Forward, no stale pin spacers or scroll lock after navigation, every flavour index button, the skip link, reduced motion, no-JS rendering, the intro fail-safe, the mobile slider and menu, and no horizontal overflow at 375, 390, 768, 1024, 1440 and 1920 px. Set `EXPECT_SITE_URL` to also assert the absolute origin.

### Visual QA scripts

```bash
node scripts/screens.mjs http://localhost:3200
```

Also: `scripts/shots.mjs` (scroll-through contact sheets), `scripts/fx-frames.mjs` (flavour sequence frames captured *while moving*, a stop mid-hand-over, fast scroll down and up), `scripts/slider-frames.mjs` (mobile swipe frames and the reduced-motion view), `scripts/pages.mjs` (catalogue and product pages at several widths), `scripts/check-modes.mjs` (intro, reduced motion, no JavaScript), `scripts/og.mjs` (Open Graph image from the live hero).

## SEO and environments

- **Site URL** (`src/lib/site.ts`): `NEXT_PUBLIC_SITE_URL` if set, otherwise the URL Vercel injects at build time (`VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_BRANCH_URL`, then `VERCEL_URL`), otherwise `http://localhost:3000` for local work. It drives `metadataBase`, canonical and hreflang links, Open Graph/Twitter images, `robots.txt` and `sitemap.xml`.
- **`/sitemap.xml`** is generated from the routes and `src/data/products.ts` (44 URLs: 22 per language) with bs/en alternates. **`/robots.txt`** allows crawling and points to the sitemap.
- **Every page** has a canonical URL and `hreflang` alternates for `bs`, `en` and `x-default` (→ `bs`).
- **Indexing stays off** (`<meta name="robots" content="noindex, nofollow">`) unless `SITE_INDEXABLE=true` is set deliberately. `vercel.json` additionally sends `X-Robots-Tag: noindex` on every environment; remove that header separately when Albina approves publication. Crawling is allowed on purpose so search engines can read the `noindex`.

## Deployment (Vercel)

The project is ready for Vercel; `vercel.json` adds long-lived caching for `/assets` and the `noindex` header. No deployment settings or access protection are changed by this repository. **Deploy only to a private or password-protected preview until Albina authorises publication.**

## Motion, accessibility and performance

- Content is fully rendered on the server. Without JavaScript, or with `prefers-reduced-motion`, the flavour sequence becomes six stacked full-height panels, Lenis is off and nothing is hidden. Scroll-in entrances animate opacity and transform only (never `visibility`), so content stays findable and clickable.
- After any route change: no pin spacer or ScrollTrigger from the previous page remains, scroll locks are cleared, new pages start at the top and Back/Forward restore the previous position.
- Only the hero can and the product-page pack are loaded with priority.
- Animations use transforms and opacity, are created inside `useGSAP`/`gsap.matchMedia` and are reverted on unmount and breakpoint change.
- The hero can is preloaded (`priority`); other product art is lazy-loaded and served as AVIF/WebP by `next/image`.
- Skip link, visible focus rings, real buttons for the flavour index and filters, `aria-current`/`aria-pressed` state, Escape closes the menu.

## Documentation

- [docs/ASSETS.md](docs/ASSETS.md) — where every asset came from and how it was made
- [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) — colour, type, illustration and motion rules
- [docs/CLIENT-APPROVALS.md](docs/CLIENT-APPROVALS.md) — unverified content and decisions Albina must approve
- [docs/screenshots/](docs/screenshots/) — desktop and mobile captures
