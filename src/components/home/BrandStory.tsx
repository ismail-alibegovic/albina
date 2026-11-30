"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import TextReveal from "@/components/motion/TextReveal";
import { getProduct } from "@/data/products";
import { Leaf, PeachHalf, OrangeSlice } from "@/components/illustrations/Fruit";

/** Scene 05 — warm cream editorial built from the authentic albina.ba text. */
export default function BrandStory() {
  const t = useTranslations("story");
  const tv = useTranslations("values");
  const ref = useRef<HTMLElement>(null);
  const carton = getProduct("orange-1l")!;
  const junior = getProduct("junior-peach-200ml")!;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = (trigger: string, extra = {}) => ({ trigger, start: "top bottom", end: "bottom top", scrub: 0.6, ...extra });
        gsap.fromTo(".bs-carton", { yPercent: 18, rotate: -14 }, { yPercent: -12, rotate: -6, ease: "none", scrollTrigger: st(".bs-comp") });
        gsap.fromTo(".bs-junior", { yPercent: 40, rotate: 16 }, { yPercent: -30, rotate: 8, ease: "none", scrollTrigger: st(".bs-comp") });
        gsap.fromTo(".bs-sun", { scale: 0.7 }, { scale: 1.1, ease: "none", scrollTrigger: st(".bs-comp") });
        gsap.fromTo(".bs-fruit", { yPercent: 60, rotate: -30 }, { yPercent: -60, rotate: 40, ease: "none", stagger: 0.1, scrollTrigger: st(".bs-comp") });
        gsap.from(".bs-p", { y: 40, autoAlpha: 0, duration: 1, stagger: 0.12, scrollTrigger: { trigger: ".bs-copy", start: "top 80%", once: true } });
        gsap.utils.toArray<HTMLElement>(".bs-value").forEach((row) => {
          gsap.from(row.querySelector(".bs-value-word"), { xPercent: -8, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 85%", once: true } });
        });
        gsap.fromTo(".bs-year", { xPercent: 10 }, { xPercent: -10, ease: "none", scrollTrigger: st(".bs-family") });
      });
    },
    { scope: ref },
  );

  const values = ["quality", "service", "environment"] as const;

  return (
    <section ref={ref} data-nav="dark" className="relative overflow-hidden bg-cream text-ink">
      <div className="grid gap-y-16 px-[var(--gutter)] pb-24 pt-[clamp(96px,14vw,200px)] lg:grid-cols-12 lg:gap-x-8">
        <p className="eyebrow col-span-full text-orange-deep">{t("kicker")}</p>
        <TextReveal
          as="h2"
          className="display col-span-full -mt-10 text-[clamp(3.2rem,8.6vw,9.5rem)] lg:col-span-10"
          lines={t.raw("headlineLines") as string[]}
        />

        {/* Composition */}
        <div className="bs-comp relative col-span-full h-[78svh] min-h-[520px] lg:col-span-6 lg:col-start-1" aria-hidden>
          <div className="bs-sun absolute left-[8%] top-[10%] aspect-square w-[78%] rounded-full bg-peach" />
          <div className="bs-carton absolute left-[20%] top-[4%] w-[30%] max-w-[230px]">
            <Image src={carton.image} alt="" width={carton.width} height={carton.height} sizes="(max-width:1024px) 30vw, 16vw" className="product-shadow h-auto w-full" />
          </div>
          <div className="bs-junior absolute left-[52%] top-[36%] w-[27%] max-w-[200px]">
            <Image src={junior.image} alt="" width={junior.width} height={junior.height} sizes="(max-width:1024px) 27vw, 14vw" className="product-shadow h-auto w-full" />
          </div>
          <PeachHalf className="bs-fruit absolute bottom-[4%] left-[4%] w-[26%]" />
          <OrangeSlice className="bs-fruit absolute right-[2%] top-[2%] w-[18%]" />
          <Leaf className="bs-fruit absolute bottom-[18%] right-[6%] w-[20%] rotate-[200deg]" color="#0F5A2A" vein="#1F7A36" />
        </div>

        <div className="bs-copy col-span-full flex flex-col justify-center gap-6 lg:col-span-5 lg:col-start-8">
          <p className="bs-p text-[clamp(1.25rem,1.05rem+0.8vw,1.75rem)] font-semibold leading-snug">{t("p1")}</p>
          <p className="bs-p prose-albina">{t("p2")}</p>
          <p className="bs-p prose-albina">{t("p3")}</p>
          <Link href="/about" className="bs-p btn mt-2 self-start">
            {t("more")}
            <span className="btn-dot" />
          </Link>
        </div>
      </div>

      {/* Values: a real list, set large */}
      <ul className="border-t border-ink/20">
        {values.map((v, i) => (
          <li key={v} className="bs-value grid items-baseline gap-4 border-b border-ink/20 px-[var(--gutter)] py-8 md:grid-cols-12 md:py-10">
            <h3 className="bs-value-word display md:col-span-7" style={{ fontSize: "clamp(3rem, 8vw, 8.5rem)", color: ["#E85D0C", "#5E1F68", "#2F8A3C"][i] }}>
              {tv(`${v}.title`)}
            </h3>
            <p className="prose-albina md:col-span-4 md:col-start-9">{tv(`${v}.text`)}</p>
          </li>
        ))}
      </ul>

      {/* Family / origin */}
      <div className="bs-family relative overflow-hidden px-[var(--gutter)] py-24 md:py-32">
        <p aria-hidden className="bs-year display pointer-events-none absolute -bottom-[0.12em] right-0 text-[clamp(10rem,40vw,44rem)] leading-none text-pineapple">
          2019
        </p>
        <div className="relative max-w-xl">
          <h3 className="display text-5xl md:text-6xl">{t("familyTitle")}</h3>
          <p className="prose-albina mt-6">{t("family")}</p>
          <p className="mt-6 font-display text-2xl font-bold uppercase">{t("since")}</p>
        </div>
      </div>
    </section>
  );
}
