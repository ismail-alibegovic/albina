"use client";
/**
 * Remembers how a visitor reached a product page from the catalogue, so the
 * product page's back link can return to the same filter and scroll position.
 */
const KEY = "albina-catalog";

type Entry = { slug: string; url: string };

export function rememberCatalogVisit(slug: string) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ slug, url: location.pathname + location.search } satisfies Entry));
  } catch {}
}

export function readCatalogVisit(): Entry | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Entry) : null;
  } catch {
    return null;
  }
}
