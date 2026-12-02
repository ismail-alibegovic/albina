"use client";
import { useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { chapterProducts, flavours, getProduct } from "@/data/products";
import { GrapeCluster, OrangeSlice, PeachHalf, PineappleRing } from "@/components/illustrations/Fruit";

/** Final fan (static state): rotation and lift per pack, forming a gentle arc. */
const FAN = [
  { rot: -9, lift: 0 },
  { rot: -3, lift: 6 },
  { rot: 3, lift: 6 },
  { rot: 9, lift: 0 },
];

export default function JuniorChapter() {
  const t = useTranslations("junior");
  const locale = useLocale() as "en" | "bs";
  const ref = useRef<HTMLElement>(null);
  const items = chapterProducts.junior.map((s) => getProduct(s)!);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The packs start as a tidy stack in the middle and open into the fan
        // while the section scrolls into view (scrubbed, but never pinned).
        const packs = gsap.utils.toArray<HTMLElement>(".jr-pack", ref.current);
        const mid = (packs.length - 1) / 2;
        gsap.from(packs, {
          xPercent: (i) => (mid - i) * 92,
          yPercent: 18,
          rotate: 0,
          ease: "power2.out",
          scrollTrigger: { trigger: ".jr-fan", start: "top 88%", end: "top 40%", scrub: 0.6 },
        });
        gsap.from(".jr-label", { opacity: 0, y: 10, duration: 0.5, stagger: 0.06, scrollTrigger: { trigger: ".jr-fan", start: "top 45%", once: true } });
        gsap.utils.toArray<HTMLElement>(".jr-fruit", ref.current).forEach((el, i) => {
          gsap.fromTo(el, { yPercent: 20 + i * 6, rotate: -20 }, { yPercent: -20 - i * 6, rotate: 20, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.8 } });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="junior" data-nav="light" className="relative overflow-hidden bg-grape px-[var(--gutter)] py-[clamp(72px,9vw,128px)] text-cream" aria-labelledby="junior-title">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <OrangeSlice className="jr-fruit absolute left-[3%] top-[5%] w-[clamp(44px,8vw,120px)] md:top-[12%]" />
        <PineappleRing className="jr-fruit absolute right-[4%] top-[4%] w-[clamp(40px,7vw,110px)] md:right-[6%] md:top-[10%]" />
        <PeachHalf className="jr-fruit absolute bottom-[10%] left-[8%] hidden w-[8vw] max-w-[120px] md:block" />
        <GrapeCluster className="jr-fruit absolute bottom-[14%] right-[7%] hidden w-[6vw] max-w-[90px] md:block" a="#B4489F" b="#8E2C8F" c="#E3306A" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl pt-8 text-center md:pt-0">
        <p className="font-display text-lg font-bold uppercase tracking-wide text-pineapple">{t("kicker")}</p>
        <h2 id="junior-title" className="display mt-3 text-balance text-[clamp(2.6rem,5vw,4.6rem)]">
          {t("title")}
        </h2>
        <p className="prose-albina mx-auto mt-4 text-lg opacity-90">{t("text")}</p>
      </div>

      <ul className="jr-fan relative z-10 mx-auto mt-10 flex max-w-[700px] items-end justify-center gap-[3%] px-[3%] sm:gap-[2%] sm:px-[8%] lg:px-[4%] md:mt-14">
        {items.map((p, i) => (
          <li key={p.slug} className="jr-pack w-[20%] min-w-0 max-w-[150px] sm:w-[23%]" style={{ transform: `translateY(${-FAN[i].lift}%) rotate(${FAN[i].rot}deg)`, transformOrigin: "50% 100%" }}>
            <Link href={{ pathname: "/products/[slug]", params: { slug: p.slug } }} className="tap-target group block outline-offset-4">
              <Image
                src={p.image}
                alt={`Albina Junior ${flavours[p.flavour].name[locale]} 200 ml`}
                width={p.width}
                height={p.height}
                loading="lazy"
                sizes="(max-width:768px) 23vw, 180px"
                className="h-auto w-full drop-shadow-[0_22px_18px_rgb(0_0_0/0.35)] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-2 motion-reduce:transition-none"
              />
              <span className="jr-label mt-3 block break-words text-center font-display text-[0.7rem] font-bold uppercase leading-tight tracking-wide sm:text-sm md:text-lg">{flavours[p.flavour].name[locale]}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="relative z-10 mt-10 text-center">
        <Link
          href={{ pathname: "/products", query: { family: "junior" } }}
          className="btn"
          style={{ "--btn-bg": "var(--color-cream)", "--btn-fg": "var(--color-grape)", "--btn-dot": "var(--color-pineapple)" } as React.CSSProperties}
        >
          {t("cta")}
          <span className="btn-dot" />
        </Link>
      </div>
    </section>
  );
}
