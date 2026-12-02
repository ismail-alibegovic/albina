"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { FILTER_KEYS, matchesFilter, products, type FilterKey } from "@/data/products";
import ProductCard from "./ProductCard";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** The full range with filters; the choice is kept in the URL as ?family=… */
export default function Catalog() {
  const t = useTranslations("explorer");
  const [filter, setFilter] = useState<FilterKey>("all");
  const grid = useRef<HTMLUListElement>(null);
  const changed = useRef(false);
  const list = useMemo(() => products.filter((p) => matchesFilter(p, filter)), [filter]);

  // Read the filter from the URL before the first paint after hydration.
  useIsoLayoutEffect(() => {
    const f = new URLSearchParams(window.location.search).get("family") as FilterKey | null;
    if (f && (FILTER_KEYS as readonly string[]).includes(f)) setFilter(f);
  }, []);

  const choose = (f: FilterKey) => {
    changed.current = true;
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === "all") url.searchParams.delete("family");
    else url.searchParams.set("family", f);
    window.history.replaceState(window.history.state, "", url);
  };

  useEffect(() => {
    if (!changed.current) return;
    if (!prefersReducedMotion() && grid.current) {
      gsap.fromTo(grid.current.children, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.025, ease: "power3.out" });
    }
    ScrollTrigger.refresh();
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label={t("filterLabel")} className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto overscroll-x-contain px-1 py-1 md:flex-wrap">
          {FILTER_KEYS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => choose(f)}
              className={`tap-target min-h-11 shrink-0 whitespace-nowrap rounded-full border-2 border-ink px-4 font-display text-base font-bold uppercase tracking-wide transition-colors duration-200 md:text-lg ${
                filter === f ? "bg-ink text-cream" : "hover:bg-ink/10"
              }`}
            >
              {t(`filters.${f}`)}
            </button>
          ))}
        </div>
        <p className="hidden text-sm font-semibold opacity-70 md:block" aria-live="polite">
          {t("showing", { count: list.length })}
        </p>
      </div>

      <ul ref={grid} className="mt-5 grid grid-cols-2 md:mt-8 md:grid-cols-3 xl:grid-cols-4">
        {list.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} fromCatalog />
          </li>
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">
        {t("showing", { count: list.length })}
      </p>
    </div>
  );
}
