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
| cream | `#FFF0CF` | Light ink, "Find your Albina" section |
| paper | `#FFF7E8` | Breathing space between colour blocks |
| leaf green | `#72C807` | From the official logo; accents, Junior wordmark |

Rules: flat colour only — no decorative gradients, no glass. Never place the logo on leaf green (the green "a" disappears). Each section declares `data-nav="dark|light"` so the navigation ink always contrasts.

## Type

- **Barlow Condensed ExtraBold**, uppercase, leading 0.78–0.84 for single lines and 0.98 for two-line names, so diacritics (Ž, Đ, Š) never touch the line above — echoes the condensed flavour names on the packs. Used large: flavour names fill the viewport width (size computed from character count), headlines 8–22 vw.
- **Bricolage Grotesque** — body copy, 16–18 px, line length ≤ 34 em.
- Small labels stay in sentence case; no tracked-out eyebrow labels on every heading.

## Composition

- Products are large but never hide the words: 56–72 % of viewport height, placed beside the headline or name rather than on top of it. Only the last letter may be grazed.
- Depth comes from layering: name → blob → product → foreground fruit. Where the can grazes a name, a clipped lower band of the name sits in front of it; fruit stays clear of text.
- Squared colour blocks butt together (catalogue, related products) like a shelf; only buttons and filter chips are pill-shaped.

## Illustration

Flat geometric fruit from the packaging vocabulary: circles, almond leaves with a two-tone midrib, radial spokes, diamond grids. Two or three colours per piece, never outlines or gradients.

## Homepage rhythm

The homepage introduces the whole range, not one format: mixed-pack hero (cream) → compact range navigation (paper) → 1 L chapter (cream, grounded group) → 330 ml chapter (flavour colour, interactive) → Junior chapter (grape purple, playful fan) → Bitter Soda (deep red, short) → brand note (paper) → business (dark green) → footer. Each chapter uses a different composition: a shelf, a single-product stage with controls, a fan, a disc with circles. None is pinned.

Relative pack scale wherever families appear together: 1 L carton 100 %, 330 ml can ≈ 70 %, Junior ≈ 57 % of the carton height (hero); thumbnails are sized per tile for legibility.

## Voice

- Bosnian: consumer-facing lines address the visitor informally ("Istraži proizvode", "Pronađi svoju Albinu", "Odaberi okus"); business lines use the formal "Vi" ("Pošaljite poslovni upit", "Albina u vašoj ponudi"). Never both in one block.
- Product names in headings follow the language (BS: Narandža, Breskva, Crveno grožđe…). English names appear only where they are printed on the packaging artwork.
- No health, environmental or superlative claims on the homepage beyond what albina.ba states.

## Motion

| Pattern | Where | Rule |
| --- | --- | --- |
| Staggered entrance | Hero | Headline lines rise from a mask, then carton, can and Junior settle (y 70 px, small rotation, ≈0.9 s each, 0.12 s apart). No looping movement |
| Sequential reveal | 1 L chapter | Floor line and disc first, then cartons back row → front row, once, when the stage reaches 78 % of the viewport |
| Selected-flavour swap | 330 ml chapter | Old name/details fade out first (0.22 s), old can lifts and fades (0.3 s), background shifts (0.45 s), new can rises and new name arrives after the old one is gone |
| Scroll-linked fan | Junior chapter | Packs open from a stack into a fan between "top 88 %" and "top 40 %"; scrubbed, never pinned |
| Drift | Bitter Soda circles, chapter fruit | Small scrubbed vertical drift only |
| Route transition | `app/[locale]/template.tsx` | One orange band lifts off in 0.42 s; never on first load |

All motion is disabled under `prefers-reduced-motion`; every chapter's static state is its finished composition, and the page is complete without JavaScript.
