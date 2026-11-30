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

One loud moment, then calm: orange hero → flavour sequence (the only pinned, scroll-driven scene) → cream "Find your Albina" grid → short brand note on paper → dark green business invitation → footer. Products are not repeated in several giant sections; the full range lives in the catalogue.

## Voice

- Bosnian: consumer-facing lines address the visitor informally ("Istraži proizvode", "Pronađi svoju Albinu", "Odaberi okus"); business lines use the formal "Vi" ("Pošaljite poslovni upit", "Albina u vašoj ponudi"). Never both in one block.
- Product names in headings follow the language (BS: Narandža, Breskva, Crveno grožđe…). English names appear only where they are printed on the packaging artwork.
- No health, environmental or superlative claims on the homepage beyond what albina.ba states.

## Motion

| Pattern | Where | Rule |
| --- | --- | --- |
| Masked line reveal | Headlines | Lines rise out of a mask with a slight rotation, `expo.out` |
| Scrubbed sequence | Flavour experience (≥ 1024 px) | One timeline. Each flavour holds still for 1.4 units, then a 0.8-unit hand-over: old name, copy and fruit leave first (≈30 % of the hand-over), the old can lifts 7 % and fades, the background shifts through the middle, the new can rises 8 % into place, and the new name arrives only after the old one is gone. No snapping during holds; a stop mid-hand-over finishes it in the scroll direction |
| Swipe slider | Flavour experience (< 1024 px) | Native scroll-snap; the next slide peeks in; the active can settles from a slight tilt |
| Parallax | Hero, brand note | Small offsets only (≤ 12 %); pointer parallax ≤ 18 px, desktop only |
| Entrances | Groups, brand note, business, inner-page heroes | Opacity + short translate, once; never `visibility`, so content stays clickable and findable |
| Idle float | Hero can, product-page pack | Slow sine yoyo, ±8 px |
| Route transition | `app/[locale]/template.tsx` | One orange band lifts off in 0.42 s; never on first load |

All motion is disabled under `prefers-reduced-motion`, and the page is complete without JavaScript.
