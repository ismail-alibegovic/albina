"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { byFamily, getProduct } from "@/data/products";
import { CustomCursorTarget } from "@/components/ui/custom-cursor";

type Key = "carton" | "can" | "junior" | "soda";

const ITEMS: { key: Key; anchor: string; color: string; ink: string; thumbs: string[]; count?: number }[] = [
  { key: "carton", anchor: "cartons", color: "#FDBE03", ink: "#0F3B22", thumbs: ["peach-1l", "apple-100-1l", "red-grape-1l"], count: byFamily("carton").length },
  { key: "can", anchor: "cans", color: "#FB7A15", ink: "#0F3B22", thumbs: ["pear-330ml", "orange-330ml", "mango-330ml"], count: byFamily("can").filter((p) => p.flavour !== "bitter-soda").length },
  { key: "junior", anchor: "junior", color: "#5E1F68", ink: "#FFF0CF", thumbs: ["junior-peach-200ml", "junior-pineapple-200ml", "junior-orange-200ml"], count: byFamily("junior").length },
  { key: "soda", anchor: "bitter-soda", color: "#C0102F", ink: "#FFF0CF", thumbs: ["bitter-soda-330ml"] },
];

/** Thumbnails are sized per tile so every family stays legible at a small size. */
const H = { carton: 92, can: 82, junior: 72 } as const;

/**
 * Early overview of every family, straight after the hero. Each tile jumps to
 * its chapter further down the page; normal anchors work without JavaScript.
 */
export default function RangeNav() {
  const t = useTranslations("range");
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".rn-tile", { y: 24, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
      });
    },
    { scope: ref },
  );

  return (
    <nav ref={ref} data-nav="dark" aria-labelledby="range-title" className="bg-paper px-[var(--gutter)] py-12 text-ink md:py-16">
      <h2 id="range-title" className="display text-[clamp(1.9rem,3vw,2.6rem)]">
        {t("title")}
      </h2>
      <ul className="mt-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {ITEMS.map((it) => (
          <li key={it.key} className="rn-tile">
            <CustomCursorTarget className="block size-auto h-full w-full hover:opacity-100">
              <a
              href={`#${it.anchor}`}
              onClick={(e) => {
                const el = document.getElementById(it.anchor);
                if (!el) return;
                e.preventDefault();
                scrollToTarget(el);
                history.replaceState(history.state, "", `#${it.anchor}`);
              }}
              className="tap-target group flex h-full flex-col overflow-hidden outline-offset-4"
              style={{ background: it.color, color: it.ink }}
            >
              <span className="relative flex h-[clamp(120px,15vw,190px)] items-end justify-center gap-[4%] px-3 pt-4" aria-hidden>
                {it.key === "soda" && (
                  <>
                    <span className="absolute left-[18%] top-[16%] aspect-square w-[16%] rounded-full bg-cream" />
                    <span className="absolute right-[16%] top-[26%] aspect-square w-[22%] rounded-full bg-soda-deep" />
                    <span className="absolute right-[30%] top-[10%] aspect-square w-[7%] rounded-full bg-silver" />
                  </>
                )}
                {it.thumbs.map((s, i) => {
                  const p = getProduct(s)!;
                  const h = it.key === "soda" ? 82 : H[p.family];
                  return (
                    <Image
                      key={s}
                      src={p.image}
                      alt=""
                      width={p.width}
                      height={p.height}
                      sizes="8vw"
                      loading="lazy"
                      className="relative w-auto translate-y-[6%] drop-shadow-[0_10px_10px_rgb(0_0_0/0.18)] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-y-0 motion-reduce:transition-none"
                      style={{ height: `${h}%`, transitionDelay: `${i * 40}ms` }}
                    />
                  );
                })}
              </span>
              <span className="flex flex-col gap-1 px-3 pb-3 pt-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2 md:px-5 md:pb-4">
                <span className="font-display text-xl font-bold uppercase leading-none md:text-2xl">{t(it.key)}</span>
                <span className="shrink-0 text-xs font-semibold opacity-80 md:text-sm">{it.count ? t("count", { count: it.count }) : t("sodaNote")}</span>
              </span>
            </a>
            </CustomCursorTarget>
          </li>
        ))}
      </ul>
    </nav>
  );
}
