import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

/**
 * Absolute site URL. Order: explicit NEXT_PUBLIC_SITE_URL, then the URLs Vercel
 * injects at build time (production domain, branch alias, deployment URL),
 * then localhost for local work.
 */
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? (fromVercel ? `https://${fromVercel}` : "http://localhost:3000")).replace(/\/$/, "");

/**
 * The concept stays out of search engines unless SITE_INDEXABLE=true is set
 * deliberately for an approved environment. Note that vercel.json also sends
 * `X-Robots-Tag: noindex`, which must be removed separately on go-live.
 */
export const INDEXABLE = process.env.SITE_INDEXABLE === "true";

type Href = Parameters<typeof getPathname>[0]["href"];

export const absolute = (path: string) => `${SITE_URL}${path}`;

export function localizedUrl(href: Href, locale: Locale) {
  return absolute(getPathname({ href, locale }));
}

/** canonical + hreflang alternates (bs, en, x-default → bs) for one route. */
export function alternatesFor(href: Href, locale: Locale): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localizedUrl(href, l);
  languages["x-default"] = localizedUrl(href, routing.defaultLocale);
  return { canonical: localizedUrl(href, locale), languages };
}

const OG_DEFAULT = { url: "/assets/og/albina-og.jpg", width: 1200, height: 630, alt: "Albina" };

/** Per-page metadata: title, canonical/hreflang and complete OG/Twitter blocks. */
export function pageMeta({
  locale,
  href,
  title,
  description,
  image,
}: {
  locale: Locale;
  href: Href;
  title?: string;
  description?: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
}): Metadata {
  const img = image ?? OG_DEFAULT;
  const url = localizedUrl(href, locale);
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: alternatesFor(href, locale),
    openGraph: {
      type: "website",
      siteName: "Albina",
      url,
      locale: locale === "bs" ? "bs_BA" : "en_GB",
      alternateLocale: locale === "bs" ? ["en_GB"] : ["bs_BA"],
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [img],
    },
    twitter: { card: "summary_large_image", ...(title ? { title } : {}), ...(description ? { description } : {}), images: [img.url] },
  };
}
