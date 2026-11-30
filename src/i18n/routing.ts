import { defineRouting } from "next-intl/routing";

/**
 * Locales shipped in this demo. The architecture supports adding "ar"
 * (RTL) later: add it here, add src/messages/ar.json, and the root layout
 * already derives `dir` from the locale via `localeDirection`.
 */
export const locales = ["bs", "en"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "bs",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/products": { bs: "/proizvodi", en: "/products" },
    "/products/[slug]": { bs: "/proizvodi/[slug]", en: "/products/[slug]" },
    "/about": { bs: "/o-nama", en: "/about" },
    "/partners": { bs: "/partneri", en: "/partners" },
    "/contact": { bs: "/kontakt", en: "/contact" },
  },
});

const RTL = new Set<string>(["ar"]);
export const localeDirection = (locale: string) => (RTL.has(locale) ? "rtl" : "ltr");
