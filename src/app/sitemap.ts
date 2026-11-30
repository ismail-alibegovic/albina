import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { products } from "@/data/products";
import { localizedUrl } from "@/lib/site";

type Href = Parameters<typeof localizedUrl>[0];

/** Generated from the real routes and product data, with bs/en alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const hrefs: Href[] = [
    "/",
    "/products",
    "/about",
    "/partners",
    "/contact",
    ...products.map((p) => ({ pathname: "/products/[slug]" as const, params: { slug: p.slug } })),
  ];
  return hrefs.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(href, locale),
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : typeof href === "string" ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(href, l)])),
      },
    })),
  );
}
