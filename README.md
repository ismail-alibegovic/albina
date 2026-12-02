# Albina — interactive website concept

A presentation concept for **Albina** (CONTINENTAL Grupa, Sarajevo): a bilingual, motion-led brand website built around the proposed new packaging.

> **Status: design concept for client review.** The website and the packaging artwork are proposals, not approved production material. Do not deploy publicly or replace albina.ba without written authorisation. Search indexing is disabled (`robots: noindex` + `X-Robots-Tag`).

![Homepage hero, 1440 px](docs/screenshots/1440-home-1-hero.jpg)

## What is in the demo

The homepage introduces the whole range in this order. Nothing is pinned; each chapter animates only within its own scroll range.

| Part | Component | What it does |
| --- | --- | --- |
| Hero | `components/home/Hero.tsx` | Cream stage with one pack from each family: 100% Apple 1 L carton behind, Red Grape 330 ml can leaning in, Junior Orange 200 ml in front. Short staggered entrance, small depth parallax on scroll, pointer parallax ≤ 14 px on desktop. CTA "Explore the full range", quieter "Business partnerships" link. Side by side from 1024 px, stacked below |
| Range navigation | `components/home/RangeNav.tsx` | Four tiles with real pack thumbnails (1 L, 330 ml, Junior, Bitter Soda) that jump to the chapters below |
| 1 L cartons | `components/home/CartonsChapter.tsx` | Six cartons rise one after another onto a shared floor line (back row, then front row) |
| 330 ml cans | `components/home/CansChapter.tsx` | One stage with flavour buttons made from the can artwork. A change runs one short timeline: old name and can leave, background follows, new can and name arrive. No pinning, no autoplay |
| Junior 200 ml | `components/home/JuniorChapter.tsx` | Four packs open from a stack into a labelled fan while the section scrolls into view; fruit drifts slowly |
| Bitter Soda | `components/home/SodaChapter.tsx` | Short red scene; circles from the pack drift upwards with scroll |
| Brand note, business | `BrandStory.tsx`, `BusinessCta.tsx` | Unchanged in structure |

The static state of every chapter is its final composition, which is what reduced-motion and no-JavaScript visitors see. Hero content that animates in is pre-hidden only when JavaScript runs and motion is allowed; a CSS fail-safe reveals it after 2 s if scripts never start.

Other pages: catalogue with URL-kept filters (`components/products/Catalog.tsx`), 17 product pages per language, About, Partnerships, Contact. There is no intro screen.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP 3.13 + ScrollTrigger + `@gsap/react` · Lenis 1.3 · next-intl 4 · Playwright.

Motion (`motion/react`) is used only by the follower dot of the shadcn-style `CustomCursor` (`src/components/ui/custom-cursor.tsx`). The dot lives in `custom-cursor-follower.tsx` and is loaded with `next/dynamic` only when the device has a mouse-like pointer (`(hover: hover) and (pointer: fine)`) and reduced motion is off, so touch devices never download `motion`. All scroll and section animation stays on GSAP. `components.json` and `cn()` in `src/lib/utils.ts` follow shadcn conventions, so further shadcn components install into `src/components/ui`.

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

Coverage: all 12 localised routes with canonical/hreflang/noindex/OG checks, robots.txt and sitemap.xml, 404s, all 17 product barcodes, Bosnian titles and consistent classification, catalogue filters in the URL, back from a product to the same filter and scroll position (also under parallel load), the hero showing a carton, a can and a Junior pack fully inside the first viewport at 1440, 768 and 390 px, range navigation to every chapter, chapter links to the right filter or product, can flavour buttons keeping name, descriptor, link and stage in sync with exactly one name visible, no Bosnian descriptors on the English homepage, no pinned sections or scroll lock across navigation and language switching, reduced motion and no-JS showing the complete compositions, the mobile menu, and no horizontal overflow at 375–1920 px. Set `EXPECT_SITE_URL` to also assert the absolute origin.

### Visual QA scripts

```bash
node scripts/screens.mjs http://localhost:3200
```

Also: `scripts/chapters.mjs` (hero and every chapter at one width, approached gradually, with overflow/pin/error check), `scripts/motion-frames.mjs` (hero entrance, carton reveal, a can flavour switch and the Junior fan captured mid-animation), `scripts/shots.mjs` (scroll-through contact sheets), `scripts/pages.mjs` (catalogue and product pages), `scripts/og.mjs` (Open Graph image from the live hero).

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
