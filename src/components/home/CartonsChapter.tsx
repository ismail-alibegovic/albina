"use client";
import { useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { chapterProducts, flavours, getProduct } from "@/data/products";
import { AppleHalf, Leaf } from "@/components/illustrations/Fruit";

/**
 * The group's final arrangement is the static state (also used for reduced
 * motion and no-JS). Back row = three slightly smaller cartons, front row =
 * three cartons offset between them, all standing on one floor line.
 */
const SLOTS = [
  { x: 2, row: 0, rot: -3 },
  { x: 35, row: 0, rot: 2 },
  { x: 68, row: 0, rot: -2 },
  { x: 17, row: 1, rot: 3 },
  { x: 51, row: 1, rot: -3 },
  { x: 84, row: 1, rot: 2 },
];

export default function CartonsChapter() {
  const t = useTranslations("cartons");
  const locale = useLocale() as "en" | "bs";
  const ref = useRef<HTMLElement>(null);
  const items = chapterProducts.carton.map((s) => getProduct(s)!);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".ct-stage", start: "top 78%", once: true } });
        tl.from(".ct-floor", { scaleX: 0.4, opacity: 0, duration: 0.7, ease: "power3.out" }, 0)
          .from(".ct-sun", { scale: 0.6, opacity: 0, duration: 0.9, ease: "power3.out" }, 0)
          // back row first, then the front row settles in front of it
          .from(".ct-pack", { y: 90, rotate: (i) => (i % 2 ? 9 : -9), opacity: 0, duration: 0.85, stagger: 0.1, ease: "power3.out" }, 0.15)
          .from(".ct-fruit", { scale: 0.5, opacity: 0, duration: 0.7, stagger: 0.08, ease: "back.out(1.6)" }, 0.6);
        gsap.fromTo(".ct-fruit", { yPercent: 10 }, { yPercent: -14, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="cartons" data-nav="dark" className="scroll-mt-0 overflow-hidden bg-cream px-[var(--gutter)] py-[clamp(72px,9vw,128px)] text-ink" aria-labelledby="cartons-title">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="font-display text-lg font-bold uppercase tracking-wide text-orange-deep">{t("kicker")}</p>
          <h2 id="cartons-title" className="display mt-3 text-balance text-[clamp(2.6rem,4.6vw,4.4rem)]">
            {t("title")}
          </h2>
          <p className="prose-albina mt-5 text-lg">{t("text")}</p>
          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold">
            {items.map((p) => (
              <li key={p.slug} className="flex items-center gap-1.5">
                <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: flavours[p.flavour].color }} />
                {flavours[p.flavour].name[locale]}
              </li>
            ))}
          </ul>
          <Link href={{ pathname: "/products", query: { family: "carton" } }} className="btn mt-8">
            {t("cta")}
            <span className="btn-dot" />
          </Link>
        </div>

        <div className="ct-stage relative mx-auto aspect-square w-full max-w-[760px] [--ct-back-b:34%] [--ct-back-h:60%] [--ct-front-h:56%] sm:aspect-[6/5] sm:[--ct-back-b:22%] sm:[--ct-back-h:68%] sm:[--ct-front-h:62%] lg:col-span-8 lg:aspect-[16/10] lg:[--ct-back-b:13%] lg:[--ct-back-h:74%] lg:[--ct-front-h:70%]">
          <span aria-hidden className="ct-sun absolute bottom-[8%] left-1/2 aspect-square w-[64%] -translate-x-1/2 rounded-full bg-peach/90" />
          <span aria-hidden className="ct-floor absolute bottom-[6%] left-0 h-[2.5%] w-full rounded-full bg-ink/12" />
          <AppleHalf className="ct-fruit absolute right-[0%] top-[4%] w-[12%]" aria-hidden />
          <Leaf className="ct-fruit absolute right-[16%] top-[0%] w-[11%] rotate-[160deg]" color="#1F6B2E" vein="#2F8A3C" aria-hidden />
          {items.map((p, i) => {
            const s = SLOTS[i];
            const back = s.row === 0;
            return (
              <Link
                key={p.slug}
                href={{ pathname: "/products/[slug]", params: { slug: p.slug } }}
                className="ct-pack group absolute block -translate-x-1/2 outline-offset-4"
                style={{
                  left: `${s.x + 7}%`,
                  bottom: back ? "var(--ct-back-b)" : "6%",
                  height: back ? "var(--ct-back-h)" : "var(--ct-front-h)",
                  aspectRatio: `${p.width} / ${p.height}`,
                  zIndex: back ? 1 : 2,
                }}
              >
                <span className="sr-only">
                  Albina {flavours[p.flavour].name[locale]} 1 L
                </span>
                <span className="tap-target block h-full w-full transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-2 motion-reduce:transition-none" style={{ rotate: `${s.rot}deg` }}>
                  <Image src={p.image} alt="" width={p.width} height={p.height} loading="lazy" sizes="(max-width:1024px) 22vw, 11vw" className="product-shadow h-full w-full object-contain" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
