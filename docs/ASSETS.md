# Asset sources

## Packaging artwork (proposed concept)

The five supplied packaging renders are kept unmodified in `design-source/packaging/`:

| File | Contents |
| --- | --- |
| `Albina orange, peach, and pineapple trio-5.webp` | 330 ml cans: Orange, Peach, Pineapple |
| `Albina fruit nectar carton trio-4.webp` | 1 L cartons: Orange, Sour Cherry & Apple, Pineapple |
| `Albina four-flavor can lineup-3.webp` | 330 ml cans: Red Grape, Pear, Mango, Bitter Soda |
| `Albina trio_ grape, apple, peach-2.webp` | 1 L cartons: Red Grape, 100% Apple, Peach |
| `Albina Junior fruit carton lineup-1.webp` | Junior 200 ml: Orange, Peach, Red Grape, Pineapple |

Source resolution: 1536 × 1024 px each.

## Product cut-outs (17)

`public/assets/products/{cans,cartons,junior}/*.webp` — transparent WebP (quality 90). Lossless PNG masters: `design-source/cutouts-png/`.

Process:

1. Each product was cropped from its group render with a generous margin.
2. The background was segmented with BiRefNet (`birefnet-general`, via `rembg`, run locally on CPU).
3. Only the largest connected region was kept, so neighbouring packs never bleed into a crop.
4. Semi-transparent edge pixels were colour-decontaminated against the studio grey, so edges sit cleanly on any flavour colour.
5. Ground shadows were removed; the site adds a consistent CSS drop shadow (`.product-shadow`) instead.
6. Every cut-out was inspected on a saturated magenta background and at 2× zoom (can rims, carton folds, screw caps, straw holes, cream fruit details).

Artwork, proportions, typography and colours were not altered. Cut-outs are 300–354 px wide and 844–975 px tall — the full resolution available in the source renders. They look sharp up to roughly 900 px display height at 1×; **for retina-sharp production use, request the original packaging files or higher-resolution renders.**

## Logo

- `public/assets/brand/albina-logo.svg` (+ `-light`, `-mono`) and the inline `src/components/ui/Logo.tsx` are vector traces (potrace) of the official logo published on albina.ba: `https://albina.ba/wp-content/uploads/2020/02/albina_logo_2.jpg` (281 × 111 px). Colours sampled from that file: green `#72C807`, dark grey `#313131`.
- `public/assets/brand/albina-mark.svg` is the green "a" alone, used as the favicon.
- Originals as downloaded: `design-source/official-logo-albina.ba.jpg`, `design-source/official-logo-mark-albina.ba.png`.
- The trace is faithful but derived from a small JPEG. **Replace with the client's vector master before any production use.**

## Fruit illustrations

`src/components/illustrations/Fruit.tsx` — original flat, geometric SVGs drawn for this project, using the shapes and colours of the packaging artwork (orange slice and whole orange, leaves, peach half, pineapple ring and whole pineapple, grape cluster and vine leaf, pear half, mango cubes, apple half, cherries, organic blobs, bubbles). No stock imagery or third-party illustration is used.

## Open Graph image

`public/assets/og/albina-og.jpg` — a 1200 × 630 capture of the live hero (`scripts/og.mjs`).

## Fonts

Loaded with `next/font/google` (self-hosted at build time, Latin + Latin Extended for č ć đ š ž):

- **Barlow Condensed** 600/700/800 — display (SIL Open Font License)
- **Bricolage Grotesque** variable — text (SIL Open Font License)

## Text and data

All company and product facts come from albina.ba (retrieved 30 November 2026): home, About Us, Contact, the four category pages and all 17 product pages. See `src/data/products.ts` for per-product source URLs.
