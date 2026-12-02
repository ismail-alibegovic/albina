"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { getProduct } from "@/data/products";

/** Circles echo the Bitter Soda pack: [left %, top %, size % of stage, tone, drift]. */
const BUBBLES: [number, number, number, "cream" | "silver" | "deep" | "ring", number][] = [
  [8, 10, 14, "cream", 1.2],
  [74, 6, 9, "silver", 1.8],
  [80, 54, 20, "deep", 0.6],
  [4, 62, 7, "ring", 2],
  [62, 82, 6, "cream", 2.4],
  [20, 84, 4, "silver", 2.8],
  [90, 32, 5, "cream", 2.2],
];

/** Shorter, contrasting chapter: deep red, circles, one can. */
export default function SodaChapter() {
  const t = useTranslations("soda");
  const can = getProduct("bitter-soda-330ml")!;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".sd-can", { y: 60, rotate: 12, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 70%", once: true } });
        gsap.from(".sd-disc", { scale: 0.7, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 70%", once: true } });
        // bubbles rise gently while the section passes
        gsap.utils.toArray<HTMLElement>(".sd-bubble", ref.current).forEach((b) => {
          const d = Number(b.dataset.drift);
          gsap.fromTo(b, { yPercent: 40 * d }, { yPercent: -60 * d, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
      });
    },
    { scope: ref },
  );

  const tone = { cream: "bg-cream", silver: "bg-silver", deep: "bg-soda-deep", ring: "border-[3px] border-silver" } as const;

  return (
    <section ref={ref} id="bitter-soda" data-nav="light" className="relative overflow-hidden bg-soda px-[var(--gutter)] py-[clamp(64px,8vw,104px)] text-cream" aria-labelledby="soda-title">
      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="relative mx-auto aspect-square w-full max-w-[460px] md:col-span-6 lg:col-span-5 lg:col-start-2" aria-hidden>
          <span className="sd-disc absolute inset-[12%] rounded-full bg-soda-deep" />
          {BUBBLES.map(([l, tp, s, c, d], i) => (
            <span key={i} className="sd-bubble absolute" data-drift={d} style={{ left: `${l}%`, top: `${tp}%`, width: `${s}%` }}>
              <span className={`block aspect-square w-full rounded-full ${tone[c]}`} />
            </span>
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="sd-can h-[88%]" style={{ transform: "rotate(-8deg)" }}>
              <Image src={can.image} alt="" width={can.width} height={can.height} loading="lazy" sizes="(max-width:768px) 40vw, 18vw" className="product-shadow h-full w-auto" />
            </div>
          </div>
        </div>
        <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
          <p className="font-display text-lg font-bold uppercase tracking-wide text-silver">{t("kicker")}</p>
          <h2 id="soda-title" className="display mt-3 text-balance text-[clamp(2.6rem,5vw,4.6rem)]">
            {t("title")}
          </h2>
          <p className="prose-albina mt-4 text-lg">{t("text")}</p>
          <Link
            href={{ pathname: "/products/[slug]", params: { slug: can.slug } }}
            className="btn mt-8"
            style={{ "--btn-bg": "var(--color-cream)", "--btn-fg": "var(--color-soda-deep)", "--btn-dot": "var(--color-silver)" } as React.CSSProperties}
          >
            {t("cta")}
            <span className="btn-dot" />
          </Link>
        </div>
      </div>
    </section>
  );
}
