"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { getProduct } from "@/data/products";

/** Bubble field: [left %, top %, size vw, tone, scroll speed] — flat colours only. */
const BUBBLES: [number, number, number, "cream" | "silver" | "deep" | "ring", number][] = [
  [58, 8, 9, "cream", 1.4],
  [86, 14, 4, "silver", 2.2],
  [70, 62, 13, "silver", 0.8],
  [92, 48, 6, "cream", 1.8],
  [57, 80, 5, "ring", 2.6],
  [80, 86, 3, "cream", 3],
  [54, 26, 3.4, "silver", 2],
  [96, 76, 10, "deep", 1.1],
  [62, 40, 2.4, "cream", 3.4],
  [8, 86, 7, "ring", 1.6],
  [4, 40, 2.6, "silver", 2.8],
];

/** Scene 08 — Bitter Soda: the sophisticated, grown-up member of the range. */
export default function BitterSoda() {
  const t = useTranslations("soda");
  const can = getProduct("bitter-soda-330ml")!;
  const ref = useRef<HTMLElement>(null);
  const title = t.raw("title") as string[];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.5 };
        gsap.utils.toArray<HTMLElement>(".sd-bubble").forEach((b) => {
          const sp = Number(b.dataset.speed);
          gsap.fromTo(b, { yPercent: 120 * sp }, { yPercent: -160 * sp, ease: "none", scrollTrigger: st });
          gsap.to(b.firstElementChild, { x: gsap.utils.random(-14, 14), duration: gsap.utils.random(1.6, 2.8), yoyo: true, repeat: -1, ease: "sine.inOut" });
        });
        gsap.fromTo(".sd-can", { yPercent: 22, rotate: 22 }, { yPercent: -14, rotate: 6, ease: "none", scrollTrigger: st });
        gsap.fromTo(".sd-disc", { scale: 0.6 }, { scale: 1.05, ease: "none", scrollTrigger: st });
        gsap.from(".sd-line .split-inner", {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: ".sd-title", start: "top 80%", once: true },
        });
      });
    },
    { scope: ref },
  );

  const tone = { cream: "bg-cream", silver: "bubble-silver", deep: "bg-soda-deep", ring: "border-[0.5vw] border-silver" } as const;

  return (
    <section ref={ref} data-nav="light" className="relative overflow-hidden bg-soda text-cream md:min-h-[110svh]" aria-labelledby="soda-title">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="sd-disc absolute right-[6%] top-1/2 aspect-square w-[min(70vw,82svh)] -translate-y-1/2 rounded-full bg-soda-deep md:right-[10%]" />
        {BUBBLES.map(([l, tp, s, c, sp], i) => (
          <div key={i} className="sd-bubble absolute" data-speed={sp} style={{ left: `${l}%`, top: `${tp}%`, width: `${s}vw`, minWidth: 14 }}>
            <div className={`aspect-square w-full rounded-full ${tone[c]}`} />
          </div>
        ))}
      </div>

      <div className="relative z-20 grid items-center gap-10 px-[var(--gutter)] py-24 md:min-h-[110svh] md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          <p className="eyebrow text-silver">{t("kicker")}</p>
          <h2 id="soda-title" className="sd-title display display-tight mt-4 text-[clamp(5.5rem,22vw,22rem)]">
            {title.map((w) => (
              <span key={w} className="sd-line split-line">
                <span className="split-inner">{w}</span>
              </span>
            ))}
          </h2>
          <p className="prose-albina mt-8 max-w-md text-lg">{t("text")}</p>
          <div className="mt-8 max-w-md border-t border-cream/30 pt-5">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-silver">{t("ingredientsTitle")}</h3>
            <p className="mt-2 text-sm leading-relaxed opacity-85" lang="en">
              {can.official.ingredients}
            </p>
          </div>
          <Link
            href={{ pathname: "/products/[slug]", params: { slug: can.slug } }}
            className="btn mt-9"
            style={{ "--btn-bg": "var(--color-cream)", "--btn-fg": "var(--color-soda-deep)", "--btn-dot": "var(--color-silver)" } as React.CSSProperties}
          >
            {t("cta")}
            <span className="btn-dot" />
          </Link>
        </div>
        <div className="relative flex justify-center md:col-span-5">
          <div className="sd-can">
            <Image
              src={can.image}
              alt="Albina Bitter Soda 330 ml"
              width={can.width}
              height={can.height}
              sizes="(max-width:768px) 50vw, 30vw"
              loading="lazy"
              className="product-shadow h-[62svh] w-auto md:h-[84svh]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
