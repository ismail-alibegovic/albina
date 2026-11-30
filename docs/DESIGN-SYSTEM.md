# Albina digital design system (concept)

The website is a direct extension of the proposed packaging: flat flavour colours, bold condensed flavour names, geometric fruit, and photoreal packs. If a section would look at home on another brand's site, it is not finished.

## Colour

Flavour colours are sampled from the packaging artwork (`src/data/products.ts → flavours`). Every flavour has a main colour, a deeper tone (blobs, shadows), a light tone and the ink the packaging itself uses on that colour.

| Token | Hex | Use |
| --- | --- | --- |
| orange | `#FB7A15` | Hero, Orange scenes |
| peach | `#FA6448` | Peach; ink `#5C1016` |
| pineapple | `#FDBE03` | Pineapple, 1 L family |
| red grape | `#5E1F68` | Red Grape; cream ink |
| pear | `#C9D44A` | Pear |
| mango | `#FB9C12` | Mango |
| bitter soda | `#C0102F` / deep `#8E0A22` | Bitter Soda; cream ink, silver `#C9CCD2` |
| apple | `#9BCB1C` | 100% Apple |
| sour cherry | `#8E0A22` | Sour Cherry & Apple |
| ink (dark green) | `#0F3B22` | Text, buttons, cans family, footer |
| cream | `#FFF0CF` | Light ink, brand wall, story |
| paper | `#FFF7E8` | Breathing space between colour blocks |
| leaf green | `#72C807` | From the official logo; accents, Junior wordmark |

Rules: flat colour only — no decorative gradients, no glass. Never place the logo on leaf green (the green "a" disappears). Each section declares `data-nav="dark|light"` so the navigation ink always contrasts.

## Type

- **Barlow Condensed ExtraBold**, uppercase, leading 0.78–0.84 — echoes the condensed flavour names on the packs. Used large: flavour names fill the viewport width (size computed from character count), headlines 8–22 vw.
- **Bricolage Grotesque** — body copy, 16–18 px, line length ≤ 34 em.
- Small labels stay in sentence case; no tracked-out eyebrow labels on every heading.

## Composition

- The product dominates: 56–88 % of viewport height in hero scenes.
- Depth comes from layering: background word → blob → product → a clipped band of the same word in front → foreground fruit. The pack appears to sit *inside* the letters.
- Squared colour blocks butt together (explorer, related products) like a shelf; only buttons and filter chips are pill-shaped.

## Illustration

Flat geometric fruit from the packaging vocabulary: circles, almond leaves with a two-tone midrib, radial spokes, diamond grids. Two or three colours per piece, never outlines or gradients.

## Motion

| Pattern | Where | Rule |
| --- | --- | --- |
| Masked line reveal | Headlines | Lines rise out of a mask with a slight rotation, `expo.out` |
| Scrubbed sequence | Flavour experience | One timeline, labels per flavour, gentle directional snap; cans hand over (old exits up, new enters from below) while the words swap in turn |
| Parallax layers | Hero, brand wall, families, soda | Different scroll speeds per layer; pointer parallax on fine pointers only |
| Idle float | Hero and sequence cans, Junior | Slow sine yoyo, ±12–16 px |
| Route transition | `app/[locale]/template.tsx` | Three flavour bands sweep up |

All motion is disabled under `prefers-reduced-motion`, and the page is complete without JavaScript.
