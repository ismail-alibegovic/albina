"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { products } from "@/data/products";
import Logo from "@/components/ui/Logo";

/**
 * Bridge between the flavour sequence and the brand story: the official logo
 * fills the screen while the whole range drifts past it in columns moving at
 * different speeds — some packs in front of the letters, some behind.
 */
const COLS = [
  { x: "4%", speed: 1.25, front: true, items: ["pineapple-1l", "junior-orange-200ml", "pear-330ml"] },
  { x: "21%", speed: 0.75, front: false, items: ["peach-330ml", "red-grape-1l", "junior-pineapple-200ml"] },
  { x: "41%", speed: 1.5, front: true, items: ["apple-100-1l", "mango-330ml", "sour-cherry-apple-1l"] },
  { x: "60%", speed: 0.9, front: false, items: ["junior-red-grape-200ml", "orange-330ml", "peach-1l"] },
  { x: "79%", speed: 1.3, front: true, items: ["bitter-soda-330ml", "orange-1l", "junior-peach-200ml"] },
];

export default function BrandWall() {
  const t = useTranslations("wall");
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".bw-col").forEach((col) => {
          const sp = Number(col.dataset.speed);
          gsap.fromTo(
            col,
            { yPercent: 40 * sp },
            { yPercent: -95 * sp, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.4 } },
          );
        });
        gsap.fromTo(".bw-logo", { scale: 0.82 }, { scale: 1.06, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.4 } });
      });
    },
    { scope: ref },
  );

  const find = (s: string) => products.find((p) => p.slug === s)!;

  return (
    <section ref={ref} data-nav="dark" aria-label={t("label")} className="relative h-[170svh] bg-cream">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Logo className="bw-logo relative z-10 w-[92vw] max-w-none" ink="var(--color-ink)" />
        </div>
        {COLS.map((c, i) => (
          <div
            key={i}
            data-speed={c.speed}
            className={`bw-col pointer-events-none absolute top-[30%] flex w-[15vw] min-w-[70px] flex-col items-center gap-[14vh] ${c.front ? "z-20" : "z-0"}`}
            style={{ left: c.x }}
            aria-hidden
          >
            {c.items.map((s, k) => {
              const p = find(s);
              return (
                <Image
                  key={s}
                  src={p.image}
                  alt=""
                  width={p.width}
                  height={p.height}
                  sizes="14vw"
                  loading="lazy"
                  className="product-shadow h-auto w-[78%]"
                  style={{ transform: `rotate(${(i + k) % 2 ? 7 : -7}deg)` }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
