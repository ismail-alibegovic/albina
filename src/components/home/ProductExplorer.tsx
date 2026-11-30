"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { flavours, products, type Product } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";

export type FilterKey = "all" | "can" | "carton" | "junior" | "soda";
const FILTERS: FilterKey[] = ["all", "can", "carton", "junior", "soda"];

const match = (p: Product, f: FilterKey) =>
  f === "all" ? true : f === "soda" ? p.flavour === "bitter-soda" : p.family === f;

/** Scene 07 — the full range as a wall of flavour-coloured blocks. */
export default function ProductExplorer({
  initial = "all",
  syncUrl = false,
  headingLevel = "h2",
}: {
  initial?: FilterKey;
  syncUrl?: boolean;
  headingLevel?: "h1" | "h2";
}) {
  const t = useTranslations("explorer");
  const [filter, setFilter] = useState<FilterKey>(initial);
  const [hover, setHover] = useState<string | null>(null);
  const grid = useRef<HTMLUListElement>(null);
  const first = useRef(true);
  const list = useMemo(() => products.filter((p) => match(p, filter)), [filter]);
  const H = headingLevel;

  useEffect(() => {
    if (!syncUrl) return;
    const f = new URLSearchParams(window.location.search).get("family") as FilterKey | null;
    if (f && FILTERS.includes(f)) setFilter(f);
  }, [syncUrl]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (syncUrl) {
      const url = new URL(window.location.href);
      if (filter === "all") url.searchParams.delete("family");
      else url.searchParams.set("family", filter);
      window.history.replaceState(null, "", url);
    }
    if (!prefersReducedMotion() && grid.current) {
      gsap.fromTo(grid.current.children, { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.035, ease: "power3.out" });
    }
    ScrollTrigger.refresh();
  }, [filter, syncUrl]);

  const tint = hover ? flavours[products.find((p) => p.slug === hover)!.flavour].color : "var(--color-paper)";

  return (
    <section
      id="explorer"
      data-nav="dark"
      className="relative px-[var(--gutter)] pb-[clamp(64px,10vw,140px)] pt-[clamp(110px,12vw,170px)] transition-colors duration-700"
      style={{ background: hover ? `color-mix(in srgb, ${tint} 22%, var(--color-paper))` : "var(--color-paper)" }}
      aria-labelledby="explorer-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-8">
        <H id="explorer-title" className="display text-[clamp(3.6rem,11vw,11rem)]">
          {t("title")}
        </H>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <div role="group" aria-label={t("filterLabel")} className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border-2 border-ink px-4 py-2 font-display text-lg font-bold uppercase tracking-wide transition-colors duration-300 ${
                  filter === f ? "bg-ink text-cream" : "hover:bg-ink/10"
                }`}
              >
                {t(`filters.${f}`)}
              </button>
            ))}
          </div>
          <p className="text-sm font-semibold opacity-70" aria-live="polite">
            {t("showing", { count: list.length })}
          </p>
        </div>
      </div>

      <ul ref={grid} className="mt-10 flex flex-wrap">
        {list.map((p) => {
          return (
            <li key={p.slug} className="relative basis-1/2 md:basis-1/3 xl:basis-1/4">
              <ProductCard product={p} onActive={setHover} />
            </li>
          );
        })}
        {/* Fills the rest of the last row: a closing call to action for trade visitors */}
        <li className="relative min-h-[220px] grow basis-1/2 md:basis-1/3 xl:basis-1/4">
          <Link href="/partners" className="group flex h-full flex-col justify-between bg-ink p-6 text-cream md:p-8">
            <span className="display text-[clamp(2.2rem,4vw,4.4rem)] transition-transform duration-500 group-hover:-translate-y-1">{t("ctaTitle")}</span>
            <span className="mt-6 flex items-end justify-between gap-4">
              <span className="max-w-[18rem] text-sm leading-snug opacity-85 md:text-base">{t("ctaText")}</span>
              <span aria-hidden className="h-4 w-4 shrink-0 rounded-full bg-leaf transition-transform duration-500 group-hover:scale-150" />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
