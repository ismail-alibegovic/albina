"use client";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { readCatalogVisit } from "@/lib/catalog-nav";

/**
 * "All products". If the visitor came here from the catalogue, go back in
 * history so the filter and scroll position are restored; otherwise link to
 * the last catalogue view (or the plain catalogue).
 */
export default function BackToCatalog({ slug, label, className }: { slug: string; label: string; className?: string }) {
  const [entry, setEntry] = useState<ReturnType<typeof readCatalogVisit>>(null);
  useEffect(() => setEntry(readCatalogVisit()), []);
  const family = entry ? new URLSearchParams(entry.url.split("?")[1] ?? "").get("family") : null;

  return (
    <Link
      href={family ? { pathname: "/products", query: { family } } : "/products"}
      className={className}
      onClick={(e) => {
        // read at click time: the effect above may not have run yet
        if (readCatalogVisit()?.slug === slug && window.history.length > 1) {
          e.preventDefault();
          window.history.back();
        }
      }}
    >
      ← {label}
    </Link>
  );
}
