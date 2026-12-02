# Open items for Albina's approval

Everything below must be confirmed by Albina / CONTINENTAL Grupa before this concept is published or used commercially.

## 1. Branding decisions

| Item | Detail | Decision needed |
| --- | --- | --- |
| Logo colourway | The official logo (albina.ba) has a leaf-green **a** and dark-grey **lbina**. The concept packaging prints the same wordmark in a single colour (dark green, cream or maroon, depending on the pack). Neither was modified: the site uses the official two-colour logo, and the packs keep their single-colour wordmark. | Confirm whether single-colour wordmark use is approved, and which logo the website should carry. |
| Logo master | The website logo is a vector trace of a 281 px JPEG from albina.ba. | Supply the original vector logo. |
| Packaging | All 17 packs are proposed concept artwork, not approved production packaging. | Approve or revise the artwork before the site goes live. |
| Packaging text glyph | On the Junior Red Grape pack, the descriptor "VOĆNI NAPITAK OD GROŽĐA" renders the letter **Đ** incorrectly in the artwork. | Correct in the packaging file. |
| Product image resolution | Cut-outs are limited to the ~900 px height of the supplied renders. | Provide higher-resolution or original packaging files for retina displays. |

## 2. Proposed copy (not from albina.ba)

| Text | Where |
| --- | --- |
| "Svijet pun okusa." / "A world of flavour." | Hero headline — proposed campaign line, not an existing Albina slogan |
| "Albina, brend iz Sarajeva: …" | Hero sentence — facts verified (brand launched in Sarajevo; range and pack types), wording proposed |
| Chapter headings: "Šest okusa, po jedan litar." / "Six flavours, one litre each.", "Odaberi okus." / "Pick a flavour.", "Četiri okusa, po 200 ml." / "Four flavours, 200 ml each.", "Nešto gazirano." / "Something sparkling.", "Albina u vašoj ponudi.", "Iz Sarajeva, od 2019." | Homepage — facts verified (counts, volumes, pack types), wording proposed |
| English product descriptors ("Orange nectar", "Red grape still drink", "100% apple juice", "Carbonated soft drink"…) | Derived from the verified classification; Bosnian pages use the text printed on the packaging |
| Business text ("poslat ćemo uzorke … naš tim brzo odgovara na svaki upit") | Condensed from the official "Samples free" and "Customer support" copy |
| Partners page lead, product enquiry text | Proposed wording |
| 404 page line | Not-found page |

The official slogan "Reward your palate with the ultimate Albina juices!" is no longer used (the footer previously repeated it twice).

## 3. Translations

albina.ba publishes its content in English only (plus one Bosnian news headline). **All Bosnian copy on this site is a new translation** and needs native review — in particular the About text, values and aluminium-can benefits.

Legal product text (product names as listed, descriptions, fruit content, ingredients) is shown **in the original English on both language versions**, with a note on the Bosnian pages, until Albina supplies approved Bosnian label text. Simple specification values (product type, packaging, shelf life) are translated.

## 4. Product classification shown on the site

albina.ba lists every juice with the same generic field "Product type: Fruit Juice", which contradicts the nectar/still-drink descriptions on the same pages. The site therefore does **not** show that field. The "Type" row is taken from the official description line; where name, description and packaging disagree, the majority is used and the case is listed here. Mapping: `src/data/products.ts → denomination`.

| Product | Shown as | Sources |
| --- | --- | --- |
| Orange, Peach, Pineapple, Pear, Mango 330 ml | Fruit nectar / Voćni nektar | name "… Nectar", description "… nectar", packaging "Nektar od …" — all agree |
| Red Grape 330 ml | Still fruit drink / Negazirani voćni napitak | name "RED GRAPE STILL DRINK" + packaging "Voćni napitak" vs description "Red grape nectar juice" — **confirm** |
| Orange, Pineapple, Peach 1 L | Fruit nectar | description "… nectar" + packaging "Nektar" vs product name "… JUICE" — **confirm** |
| Sour Cherry & Apple 1 L | Fruit nectar | description "Pulpy fruit nectar" + packaging; name says "FRUIT JUICE" — **confirm** |
| Red Grape 1 L, Junior Red Grape | Still fruit drink | description "Red grape still drink" + packaging |
| 100% Apple 1 L | Fruit juice / Voćni sok | "Apple juice from concentrate. Fruit content 100%." + packaging "Sok od jabuke" |
| Junior Orange, Peach, Pineapple | Fruit nectar | description + packaging |
| Bitter Soda | Carbonated soft drink / Gazirano bezalkoholno piće | "Soft Carbonated Drink" + packaging "Gazirano piće" |

Ingredients and fruit-content lines are shown as published on albina.ba (English) on both language versions, with a small "label text as published on albina.ba" note, until Albina supplies approved Bosnian label text.

## 5. Data checks

| Item | Observation |
| --- | --- |
| Nutritional values | albina.ba publishes none. None are shown. Supply declarations if they should appear. |
| Fruit content and ingredients | Transcribed from albina.ba. Spelling slips were corrected ("concentreted" → "concentrated", "purree" → "purée", "Tetra Brick" → "Tetra Brik"); meaning and percentages unchanged. Please verify against current labels. |
| Mango | albina.ba lists "Fruit content minimum 25%" with "mango purée from concentrate (25.5%)". |
| Red Grape 330 ml | albina.ba calls it "RED GRAPE STILL DRINK" in the name and "Red grape nectar juice" in the description; the packaging says "Voćni napitak". Confirm the legal denomination. |
| Sour Cherry & Apple | albina.ba names it "SOURCHERRY AND APPLE FRUIT JUICE" with the description "Pulpy fruit nectar sourcherry"; the packaging says "Nektar od višnje i jabuke". |
| Apple 100% | albina.ba lists it under "Fruit juice" with "Apple juice concentrate (100%)". |
| About text | The official About page says "quality local fruits direct from the farm", while several ingredient lists name concentrates. Both are reproduced as published; consider aligning the claims. |
| "Never add preservatives" | Reproduced from the official About page and the alu-can benefits. Confirm it holds for every product. |
| Distribution | albina.ba describes Albina as "a regionally recognised brand" but names no markets or distributors. No markets, statistics or certifications are claimed on this site. Supply verified distribution information if it should be shown. |
| Contact | CONTINENTAL Grupa, Branilaca Šipa 10, 71000 Sarajevo; +387 33 212 012; info@albina.ba; www.continentalgroup.ba — confirm these are current. |
| Social links | facebook.com/AlbinaJuice and instagram.com/albinajuice, from albina.ba — confirm they are active. |
| News | albina.ba's news list contains placeholder "Lorem ipsum" items. News was not migrated; only the May 2022 Sarajevo Business Forum participation is mentioned (Partners page). |

## 6. Functionality and publishing

- Enquiries open the visitor's e-mail client (`mailto:info@albina.ba`). There is no contact form backend; albina.ba's form was not reproduced.
- The site is set to `noindex` in page metadata (switchable only with `SITE_INDEXABLE=true`) and through the `X-Robots-Tag` header in `vercel.json`. Do not deploy publicly or point any Albina domain at it without written authorisation.
- Canonical URLs use the Vercel production URL of the project when no `NEXT_PUBLIC_SITE_URL` is set. Set `NEXT_PUBLIC_SITE_URL` once a final domain is agreed.
