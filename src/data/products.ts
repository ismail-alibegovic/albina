/**
 * Centralised product catalogue.
 *
 * SOURCE OF TRUTH
 * - Every value under `official` is transcribed from the product pages on
 *   https://albina.ba/portfolio-item/… (retrieved 30 Nov 2026). Only obvious
 *   spelling slips were corrected (e.g. "concentreted" → "concentrated",
 *   "purree" → "purée"); meaning, order and percentages are unchanged.
 * - `packaging` values (flavour name, Bosnian descriptor, volume) are read
 *   from the proposed concept packaging artwork, which is NOT yet approved.
 * - No nutritional values (energy, sugar, etc.) are published on albina.ba,
 *   so none are shown anywhere on this site.
 */

export type Family = "can" | "carton" | "junior";
export type FlavourKey =
  | "orange"
  | "peach"
  | "pineapple"
  | "red-grape"
  | "pear"
  | "mango"
  | "bitter-soda"
  | "apple"
  | "sour-cherry-apple";

export type Localised = { en: string; bs: string };

export type Flavour = {
  key: FlavourKey;
  name: Localised;
  /** Main flat colour, sampled from the packaging artwork. */
  color: string;
  /** Deeper tone of the same hue, for blobs and shadows. */
  deep: string;
  /** Lighter tone, for highlights. */
  light: string;
  /** Ink colour the packaging uses on this background. */
  ink: string;
  /** Whether the ink is light (cream) – used to flip the navigation. */
  inkIsLight: boolean;
};

export const flavours: Record<FlavourKey, Flavour> = {
  orange: {
    key: "orange",
    name: { en: "Orange", bs: "Narandža" },
    color: "#FB7A15",
    deep: "#E85D0C",
    light: "#FFD27A",
    ink: "#0F3B22",
    inkIsLight: false,
  },
  peach: {
    key: "peach",
    name: { en: "Peach", bs: "Breskva" },
    color: "#FA6448",
    deep: "#E2402F",
    light: "#FFC23A",
    ink: "#5C1016",
    inkIsLight: false,
  },
  pineapple: {
    key: "pineapple",
    name: { en: "Pineapple", bs: "Ananas" },
    color: "#FDBE03",
    deep: "#E99A06",
    light: "#FFE36B",
    ink: "#0F3B22",
    inkIsLight: false,
  },
  "red-grape": {
    key: "red-grape",
    name: { en: "Red Grape", bs: "Crveno grožđe" },
    color: "#5E1F68",
    deep: "#471450",
    light: "#D91E5B",
    ink: "#FFF0CF",
    inkIsLight: true,
  },
  pear: {
    key: "pear",
    name: { en: "Pear", bs: "Kruška" },
    color: "#C9D44A",
    deep: "#8FB41F",
    light: "#FFF0CF",
    ink: "#0F3B22",
    inkIsLight: false,
  },
  mango: {
    key: "mango",
    name: { en: "Mango", bs: "Mango" },
    color: "#FB9C12",
    deep: "#E5371F",
    light: "#FFD21F",
    ink: "#0F3B22",
    inkIsLight: false,
  },
  "bitter-soda": {
    key: "bitter-soda",
    name: { en: "Bitter Soda", bs: "Bitter Soda" },
    color: "#C0102F",
    deep: "#8E0A22",
    light: "#FFF0CF",
    ink: "#FFF0CF",
    inkIsLight: true,
  },
  apple: {
    key: "apple",
    name: { en: "100% Apple", bs: "100% jabuka" },
    color: "#9BCB1C",
    deep: "#6FA312",
    light: "#FFF0CF",
    ink: "#0F3B22",
    inkIsLight: false,
  },
  "sour-cherry-apple": {
    key: "sour-cherry-apple",
    name: { en: "Sour Cherry & Apple", bs: "Višnja i jabuka" },
    color: "#8E0A22",
    deep: "#6A0619",
    light: "#E3122D",
    ink: "#FFF0CF",
    inkIsLight: true,
  },
};

export type OfficialData = {
  /** Product name exactly as listed on albina.ba */
  productName: string;
  productType: string;
  packaging: string;
  range: string;
  volume: string;
  shelfLife: string;
  barcode: string;
  /** Legal description line, e.g. "Orange nectar from concentrate." */
  description: string;
  fruitContent?: string;
  ingredients: string;
  sourceUrl: string;
};

export type Product = {
  slug: string;
  family: Family;
  flavour: FlavourKey;
  image: string;
  /** Pixel size of the transparent cut-out. */
  width: number;
  height: number;
  volume: string;
  /** Flavour name as printed on the concept packaging. */
  packName: string;
  /** Bosnian descriptor as printed on the concept packaging. */
  packDescriptor: string;
  official: OfficialData;
};

const SRC = "https://albina.ba/portfolio-item";

export const products: Product[] = [
  // ───────────────────────────── 330 ml cans
  {
    slug: "orange-330ml",
    family: "can",
    flavour: "orange",
    image: "/assets/products/cans/orange.webp",
    width: 353,
    height: 918,
    volume: "330 ml",
    packName: "ORANGE",
    packDescriptor: "Nektar od narandže",
    official: {
      productName: "ORANGE Nectar",
      productType: "Fruit Juice",
      packaging: "Aluminium can",
      range: "Sleek",
      volume: "330 ml",
      shelfLife: "12 months",
      barcode: "3877002082122",
      description: "Orange juice nectar.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients: "Orange juice from concentrate, water, sugar, citric acid. Pasteurised.",
      sourceUrl: `${SRC}/orange-juice/`,
    },
  },
  {
    slug: "peach-330ml",
    family: "can",
    flavour: "peach",
    image: "/assets/products/cans/peach.webp",
    width: 354,
    height: 918,
    volume: "330 ml",
    packName: "PEACH",
    packDescriptor: "Nektar od breskve",
    official: {
      productName: "PEACH Nectar",
      productType: "Fruit Juice",
      packaging: "Aluminium can",
      range: "Sleek",
      volume: "330 ml",
      shelfLife: "12 months",
      barcode: "3877002082108",
      description: "Peach nectar.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients:
        "Peach purée, acidifier: citric acid (E330), crystal sucrose, antioxidant: ascorbic acid, water. Pasteurised.",
      sourceUrl: `${SRC}/peach-juice-nutritional-fruit-juice/`,
    },
  },
  {
    slug: "pineapple-330ml",
    family: "can",
    flavour: "pineapple",
    image: "/assets/products/cans/pineapple.webp",
    width: 353,
    height: 918,
    volume: "330 ml",
    packName: "PINEAPPLE",
    packDescriptor: "Nektar od ananasa",
    official: {
      productName: "PINEAPPLE Nectar",
      productType: "Fruit Juice",
      packaging: "Aluminium can",
      range: "Sleek",
      volume: "330 ml",
      shelfLife: "12 months",
      barcode: "3877002082139",
      description: "Pineapple nectar.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients: "Pineapple juice concentrate (50%), citric acid (E330), sugar, water. Pasteurised.",
      sourceUrl: `${SRC}/pineapple-juice-nutritional-fruit-juice/`,
    },
  },
  {
    slug: "red-grape-330ml",
    family: "can",
    flavour: "red-grape",
    image: "/assets/products/cans/red-grape.webp",
    width: 324,
    height: 915,
    volume: "330 ml",
    packName: "RED GRAPE",
    packDescriptor: "Voćni napitak od grožđa",
    official: {
      productName: "RED GRAPE STILL DRINK",
      productType: "Fruit Juice",
      packaging: "Aluminium can",
      range: "Sleek",
      volume: "330 ml",
      shelfLife: "12 months",
      barcode: "3877002082115",
      description: "Red grape nectar juice.",
      fruitContent: "Fruit content minimum 30%.",
      ingredients:
        "Red grape juice from concentrate (30%), water, sugar, acidulant: citric acid, natural flavouring. Pasteurised.",
      sourceUrl: `${SRC}/red-grape-nutritional-fruit-juice/`,
    },
  },
  {
    slug: "pear-330ml",
    family: "can",
    flavour: "pear",
    image: "/assets/products/cans/pear.webp",
    width: 324,
    height: 916,
    volume: "330 ml",
    packName: "PEAR",
    packDescriptor: "Nektar od kruške",
    official: {
      productName: "PEAR Nectar",
      productType: "Fruit Juice",
      packaging: "Aluminium can",
      range: "Sleek",
      volume: "330 ml",
      shelfLife: "12 months",
      barcode: "3877002082207",
      description: "Pear nectar.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients: "Pear purée, sugar, citric acid monohydrate (E330), water. Pasteurised.",
      sourceUrl: `${SRC}/pear-nutritional-fruit-juice/`,
    },
  },
  {
    slug: "mango-330ml",
    family: "can",
    flavour: "mango",
    image: "/assets/products/cans/mango.webp",
    width: 323,
    height: 916,
    volume: "330 ml",
    packName: "MANGO",
    packDescriptor: "Nektar od manga",
    official: {
      productName: "MANGO Nectar",
      productType: "Fruit Juice",
      packaging: "Aluminium can",
      range: "Sleek",
      volume: "330 ml",
      shelfLife: "12 months",
      barcode: "3877002082146",
      description: "Mango nectar.",
      fruitContent: "Fruit content minimum 25%.",
      ingredients: "Water, mango purée from concentrate (25.5%), sugar, acid: citric acid (E330). Pasteurised.",
      sourceUrl: `${SRC}/mango-nutritional-fruit-juice/`,
    },
  },
  {
    slug: "bitter-soda-330ml",
    family: "can",
    flavour: "bitter-soda",
    image: "/assets/products/cans/bitter-soda.webp",
    width: 326,
    height: 915,
    volume: "330 ml",
    packName: "BITTER SODA",
    packDescriptor: "Gazirano piće",
    official: {
      productName: "BITTER SODA",
      productType: "Soft Carbonated Drink",
      packaging: "Aluminium can",
      range: "Sleek",
      volume: "330 ml",
      shelfLife: "12 months",
      barcode: "3877002082153",
      description: "Bitter soda.",
      ingredients:
        "Water, sugar, carbon dioxide, acidifying agent: citric acid (E330), natural flavouring, colour: black carrot juice concentrate.",
      sourceUrl: `${SRC}/bitter-soda-soft-carbonated-drink/`,
    },
  },
  // ───────────────────────────── 1 L cartons
  {
    slug: "orange-1l",
    family: "carton",
    flavour: "orange",
    image: "/assets/products/cartons/orange.webp",
    width: 302,
    height: 975,
    volume: "1 L",
    packName: "ORANGE",
    packDescriptor: "Nektar od narandže",
    official: {
      productName: "ORANGE JUICE",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Prisma",
      volume: "1 L",
      shelfLife: "12 months",
      barcode: "3877002082016",
      description: "Orange nectar from concentrate.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients:
        "Water, orange juice from concentrate (min. 50%), sugar, glucose-fructose syrup, acidifier: citric acid, antioxidant: ascorbic acid. Pasteurised.",
      sourceUrl: `${SRC}/orange-juice-2/`,
    },
  },
  {
    slug: "sour-cherry-apple-1l",
    family: "carton",
    flavour: "sour-cherry-apple",
    image: "/assets/products/cartons/sour-cherry-apple.webp",
    width: 308,
    height: 975,
    volume: "1 L",
    packName: "SOUR CHERRY & APPLE",
    packDescriptor: "Nektar od višnje i jabuke",
    official: {
      productName: "SOUR CHERRY AND APPLE FRUIT JUICE",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Prisma",
      volume: "1 L",
      shelfLife: "12 months",
      barcode: "3877002082009",
      description: "Pulpy fruit nectar, sour cherry.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients:
        "Water, cherry fruit purée (26%), apple fruit purée (24%), sugar, glucose syrup, acid: citric acid (E330), antioxidant: L-ascorbic acid. Pasteurised.",
      sourceUrl: `${SRC}/sourcherry-and-apple-fruit-juice/`,
    },
  },
  {
    slug: "pineapple-1l",
    family: "carton",
    flavour: "pineapple",
    image: "/assets/products/cartons/pineapple.webp",
    width: 300,
    height: 975,
    volume: "1 L",
    packName: "PINEAPPLE",
    packDescriptor: "Nektar od ananasa",
    official: {
      productName: "PINEAPPLE JUICE",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Prisma",
      volume: "1 L",
      shelfLife: "12 months",
      barcode: "3877002082061",
      description: "Pineapple nectar from concentrate.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients:
        "Water, pineapple juice concentrate (50%), sugar, glucose-fructose syrup, acidulant: citric acid (E330), antioxidant: ascorbic acid. Pasteurised.",
      sourceUrl: `${SRC}/pineapple-juice/`,
    },
  },
  {
    slug: "red-grape-1l",
    family: "carton",
    flavour: "red-grape",
    image: "/assets/products/cartons/red-grape.webp",
    width: 305,
    height: 974,
    volume: "1 L",
    packName: "RED GRAPE",
    packDescriptor: "Voćni napitak od grožđa",
    official: {
      productName: "RED GRAPE STILL DRINK",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Prisma",
      volume: "1 L",
      shelfLife: "12 months",
      barcode: "3877002082078",
      description: "Red grape still drink.",
      fruitContent: "Fruit content minimum 30%.",
      ingredients:
        "Water, red grape juice from concentrate (30%), sugar, glucose-fructose syrup, acidulant: citric acid, antioxidant: ascorbic acid, natural flavouring. Pasteurised.",
      sourceUrl: `${SRC}/red-grape-still-drink/`,
    },
  },
  {
    slug: "apple-100-1l",
    family: "carton",
    flavour: "apple",
    image: "/assets/products/cartons/apple.webp",
    width: 304,
    height: 974,
    volume: "1 L",
    packName: "100% APPLE",
    packDescriptor: "Sok od jabuke",
    official: {
      productName: "APPLE JUICE 100%",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Prisma",
      volume: "1 L",
      shelfLife: "12 months",
      barcode: "3877002082054",
      description: "Apple juice from concentrate.",
      fruitContent: "Fruit content 100%.",
      ingredients: "Apple juice concentrate (100%), antioxidant: ascorbic acid. Pasteurised.",
      sourceUrl: `${SRC}/apple-juice-100/`,
    },
  },
  {
    slug: "peach-1l",
    family: "carton",
    flavour: "peach",
    image: "/assets/products/cartons/peach.webp",
    width: 307,
    height: 973,
    volume: "1 L",
    packName: "PEACH",
    packDescriptor: "Nektar od breskve",
    official: {
      productName: "PEACH JUICE",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Prisma",
      volume: "1 L",
      shelfLife: "12 months",
      barcode: "3877002082092",
      description: "Peach nectar.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients:
        "Water, peach purée, sugar, glucose-fructose syrup, acidifier: citric acid (E330), antioxidant: ascorbic acid. Pasteurised.",
      sourceUrl: `${SRC}/peach-juice/`,
    },
  },
  // ───────────────────────────── Junior 200 ml
  {
    slug: "junior-orange-200ml",
    family: "junior",
    flavour: "orange",
    image: "/assets/products/junior/orange.webp",
    width: 324,
    height: 844,
    volume: "200 ml",
    packName: "ORANGE",
    packDescriptor: "Nektar od narandže",
    official: {
      productName: "Junior Orange juice",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Brik",
      volume: "200 ml",
      shelfLife: "12 months",
      barcode: "3877002082191",
      description: "Orange nectar from concentrate.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients:
        "Water, orange juice from concentrate (min. 50%), sugar, glucose-fructose syrup, acidifier: citric acid, antioxidant: ascorbic acid. Pasteurised.",
      sourceUrl: `${SRC}/junior-orange-juice/`,
    },
  },
  {
    slug: "junior-peach-200ml",
    family: "junior",
    flavour: "peach",
    image: "/assets/products/junior/peach.webp",
    width: 322,
    height: 844,
    volume: "200 ml",
    packName: "PEACH",
    packDescriptor: "Nektar od breskve",
    official: {
      productName: "Junior Peach juice",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Brik",
      volume: "200 ml",
      shelfLife: "12 months",
      barcode: "3877002082160",
      description: "Peach nectar.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients:
        "Water, peach purée, sugar, glucose-fructose syrup, acidifier: citric acid (E330), antioxidant: ascorbic acid. Pasteurised.",
      sourceUrl: `${SRC}/junior-peach-juice/`,
    },
  },
  {
    slug: "junior-red-grape-200ml",
    family: "junior",
    flavour: "red-grape",
    image: "/assets/products/junior/red-grape.webp",
    width: 320,
    height: 845,
    volume: "200 ml",
    packName: "RED GRAPE",
    packDescriptor: "Voćni napitak od grožđa",
    official: {
      productName: "Junior Red Grape juice",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Brik",
      volume: "200 ml",
      shelfLife: "12 months",
      barcode: "3877002082177",
      description: "Red grape still drink.",
      fruitContent: "Fruit content minimum 30%.",
      ingredients:
        "Water, red grape juice from concentrate (30%), sugar, glucose-fructose syrup, acidulant: citric acid, antioxidant: ascorbic acid, natural flavouring. Pasteurised.",
      sourceUrl: `${SRC}/junior-red-grape-juice/`,
    },
  },
  {
    slug: "junior-pineapple-200ml",
    family: "junior",
    flavour: "pineapple",
    image: "/assets/products/junior/pineapple.webp",
    width: 326,
    height: 844,
    volume: "200 ml",
    packName: "PINEAPPLE",
    packDescriptor: "Nektar od ananasa",
    official: {
      productName: "Junior Pineapple juice",
      productType: "Fruit Juice",
      packaging: "Tetra Pak",
      range: "Tetra Brik",
      volume: "200 ml",
      shelfLife: "12 months",
      barcode: "3877002082184",
      description: "Pineapple nectar from concentrate.",
      fruitContent: "Fruit content minimum 50%.",
      ingredients:
        "Water, pineapple juice concentrate (50%), sugar, glucose-fructose syrup, acidulant: citric acid (E330), antioxidant: ascorbic acid. Pasteurised.",
      sourceUrl: `${SRC}/junior-pineapple-juice/`,
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const byFamily = (family: Family) => products.filter((p) => p.family === family);

/** Same flavour, other packaging formats. */
export const otherFormats = (p: Product) =>
  products.filter((o) => o.flavour === p.flavour && o.slug !== p.slug);

/** Related: same family, different flavour. */
export const related = (p: Product, n = 4) => {
  const pool = products.filter((o) => o.family === p.family && o.flavour !== p.flavour);
  const start = Math.max(0, pool.findIndex((o) => products.indexOf(o) > products.indexOf(p)));
  return [...pool.slice(start), ...pool.slice(0, start)].slice(0, n);
};

export const contact = {
  company: "CONTINENTAL Grupa",
  street: "Branilaca Šipa 10",
  city: "71000 Sarajevo",
  country: { en: "Bosnia and Herzegovina", bs: "Bosna i Hercegovina" },
  phone: "+387 33 212 012",
  phoneHref: "tel:+38733212012",
  email: "info@albina.ba",
  web: "www.albina.ba",
  groupWeb: "www.continentalgroup.ba",
  groupWebHref: "http://www.continentalgroup.ba",
  facebook: "https://www.facebook.com/AlbinaJuice",
  instagram: "https://www.instagram.com/albinajuice/",
};

/** "min. 50%" / "100%" — compact form of the official fruit-content line. */
export const fruitShort = (p: Product) => {
  const fc = p.official.fruitContent;
  const pct = fc?.match(/\d+%/)?.[0];
  if (!fc || !pct) return null;
  return /minimum/i.test(fc) ? `min. ${pct}` : pct;
};

/**
 * Legal denomination, decided from the official albina.ba data, never by
 * assumption. albina.ba files every juice under one generic "Product type:
 * Fruit Juice", so that field is not shown. Instead the denomination follows
 * the official description line; where the description, product name and
 * packaging disagree, the majority wins and the case is listed in
 * docs/CLIENT-APPROVALS.md (Red Grape 330 ml, Orange/Pineapple/Peach 1 L names).
 */
export type Denomination = "nectar" | "still-drink" | "juice" | "carbonated";

export const denomination: Record<string, Denomination> = {
  "orange-330ml": "nectar", // name "ORANGE Nectar", description "Orange juice nectar."
  "peach-330ml": "nectar",
  "pineapple-330ml": "nectar",
  "red-grape-330ml": "still-drink", // name "STILL DRINK" + packaging "Voćni napitak" vs description "nectar juice"
  "pear-330ml": "nectar",
  "mango-330ml": "nectar",
  "bitter-soda-330ml": "carbonated",
  "orange-1l": "nectar", // description "Orange nectar from concentrate." (name says "JUICE")
  "sour-cherry-apple-1l": "nectar", // "Pulpy fruit nectar"
  "pineapple-1l": "nectar",
  "red-grape-1l": "still-drink",
  "apple-100-1l": "juice", // "Apple juice from concentrate. Fruit content 100%."
  "peach-1l": "nectar",
  "junior-orange-200ml": "nectar",
  "junior-peach-200ml": "nectar",
  "junior-red-grape-200ml": "still-drink",
  "junior-pineapple-200ml": "nectar",
};

export const denominationLabel: Record<Denomination, Localised> = {
  nectar: { en: "Fruit nectar", bs: "Voćni nektar" },
  "still-drink": { en: "Still fruit drink", bs: "Negazirani voćni napitak" },
  juice: { en: "Fruit juice", bs: "Voćni sok" },
  carbonated: { en: "Carbonated soft drink", bs: "Gazirano bezalkoholno piće" },
};

/** Catalogue filters; values are kept in the URL as ?family=… */
export const FILTER_KEYS = ["all", "can", "carton", "junior", "soda"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];
export const matchesFilter = (p: Product, f: FilterKey) =>
  f === "all" ? true : f === "soda" ? p.flavour === "bitter-soda" : p.family === f;

/** Split a display name into balanced lines when it is long (e.g. "CRVENO GROŽĐE"). */
export const displayLines = (name: string, max = 10) => {
  if (name.length <= max || !name.includes(" ")) return [name];
  const words = name.split(" ");
  let best: string[] = [name];
  let bestLen = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const l = Math.max(a.length, b.length);
    if (l < bestLen) {
      bestLen = l;
      best = [a, b];
    }
  }
  return best;
};

/**
 * Short product descriptor in the visitor's language. Bosnian uses the text
 * printed on the packaging ("Nektar od narandže"); English is derived from the
 * same verified classification ("Orange nectar"), never invented.
 */
const EN_DESCRIPTOR: Record<FlavourKey, string> = {
  orange: "Orange nectar",
  peach: "Peach nectar",
  pineapple: "Pineapple nectar",
  "red-grape": "Red grape still drink",
  pear: "Pear nectar",
  mango: "Mango nectar",
  "bitter-soda": "Carbonated soft drink",
  apple: "100% apple juice",
  "sour-cherry-apple": "Sour cherry and apple nectar",
};
export const descriptor = (p: Product, locale: "en" | "bs") => (locale === "bs" ? p.packDescriptor : EN_DESCRIPTOR[p.flavour]);

/** Products per homepage chapter, in display order. */
export const chapterProducts = {
  carton: ["red-grape-1l", "peach-1l", "apple-100-1l", "orange-1l", "sour-cherry-apple-1l", "pineapple-1l"],
  can: ["orange-330ml", "peach-330ml", "pineapple-330ml", "red-grape-330ml", "pear-330ml", "mango-330ml"],
  junior: ["junior-orange-200ml", "junior-peach-200ml", "junior-red-grape-200ml", "junior-pineapple-200ml"],
} as const;
