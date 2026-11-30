"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { byFamily, type Family } from "@/data/products";
import { GrapeCluster, Leaf, OrangeSlice, PeachHalf, PineappleRing } from "@/components/illustrations/Fruit";

function Intro({ family, dark }: { family: Family; dark?: boolean }) {
  const t = useTranslations("families");
  const count = byFamily(family).length;
  return (
    <div className="relative z-30 max-w-sm">
      <h3 className="display text-5xl md:text-6xl">{t(`${family}.name`)}</h3>
      <p className="mt-2 text-sm font-semibold opacity-75">{t("count", { count })}</p>
      <p className="prose-albina mt-5">{t(`${family}.text`)}</p>
      <Link
        href={{ pathname: "/products", query: { family } }}
        className="btn mt-7"
        style={dark ? ({ "--btn-bg": "var(--color-cream)", "--btn-fg": "var(--color-ink)", "--btn-dot": "var(--color-orange)" } as React.CSSProperties) : undefined}
      >
        {t(`${family}.cta`)}
        <span className="btn-dot" />
      </Link>
    </div>
  );
}

/** Scene 06 — the three packaging families, each with its own composition. */
export default function ProductFamilies() {
  const t = useTranslations("families");
  const ref = useRef<HTMLElement>(null);
  const cans = byFamily("can");
  const cartons = byFamily("carton");
  const juniors = byFamily("junior");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Cans fan open like a hand of cards.
        const fan = gsap.utils.toArray<HTMLElement>(".pf-can");
        const mid = (fan.length - 1) / 2;
        gsap.fromTo(
          fan,
          { xPercent: (i) => (mid - i) * 95, rotate: 0, y: 0 },
          {
            xPercent: 0,
            rotate: (i) => (i - mid) * 7,
            y: (i) => Math.abs(i - mid) ** 2 * 9,
            ease: "power2.out",
            scrollTrigger: { trigger: ".pf-cans", start: "top 75%", end: "center 55%", scrub: 0.8 },
          },
        );
        gsap.fromTo(".pf-cans-word", { xPercent: 12 }, { xPercent: -12, ease: "none", scrollTrigger: { trigger: ".pf-cans", start: "top bottom", end: "bottom top", scrub: 0.5 } });

        // Cartons rise like a skyline, each at its own speed.
        gsap.utils.toArray<HTMLElement>(".pf-carton").forEach((el, i) => {
          gsap.fromTo(el, { yPercent: 16 + (i % 3) * 10 }, { yPercent: -4 - (i % 2) * 8, ease: "none", scrollTrigger: { trigger: ".pf-cartons", start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
        gsap.fromTo(".pf-cartons-word", { yPercent: 30 }, { yPercent: -20, ease: "none", scrollTrigger: { trigger: ".pf-cartons", start: "top bottom", end: "bottom top", scrub: 0.5 } });

        // Junior packs tumble in, then keep bobbing.
        gsap.from(".pf-junior", {
          yPercent: 120,
          rotate: (i) => (i % 2 ? 40 : -40),
          duration: 1.3,
          stagger: 0.1,
          ease: "back.out(1.5)",
          scrollTrigger: { trigger: ".pf-juniors", start: "top 65%", once: true },
        });
        gsap.to(".pf-junior-bob", { y: -16, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.25 } });
        gsap.from(".pf-junior-fruit", { scale: 0, rotate: -120, duration: 1.2, stagger: 0.08, ease: "back.out(1.6)", scrollTrigger: { trigger: ".pf-juniors", start: "top 60%", once: true } });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="families" aria-labelledby="families-title">
      <h2 id="families-title" className="sr-only">{t("title")}</h2>

      {/* 330 ml — dark green, fanned cans */}
      <div data-nav="light" className="pf-cans relative flex min-h-[100svh] flex-col overflow-hidden bg-ink px-[var(--gutter)] pb-16 pt-28 text-cream">
        <p aria-hidden className="pf-cans-word display pointer-events-none absolute left-0 top-[16%] whitespace-nowrap text-[38vw] leading-none text-[#164d2e]">
          {t("can.big")}
        </p>
        <Intro family="can" dark />
        <div className="relative z-20 mt-auto flex items-end justify-center pt-10" aria-hidden>
          {cans.map((p) => (
            <div key={p.slug} className="pf-can -mx-[1.6vw] w-[17vw] max-w-[190px] origin-bottom md:-mx-[1vw] md:w-[12vw]">
              <Image src={p.image} alt="" width={p.width} height={p.height} sizes="(max-width:768px) 17vw, 12vw" className="product-shadow h-auto w-full" />
            </div>
          ))}
        </div>
      </div>

      {/* 1 L — cream, skyline of cartons */}
      <div data-nav="dark" className="pf-cartons relative flex min-h-[100svh] flex-col overflow-hidden bg-pineapple px-[var(--gutter)] pt-28 text-ink md:flex-row md:items-stretch">
        <p aria-hidden className="pf-cartons-word display pointer-events-none absolute -right-[2vw] top-[4%] text-[46vw] leading-[0.8] text-[#F5A500] md:text-[40vw]">
          {t("carton.big")}
        </p>
        <div className="md:pt-16">
          <Intro family="carton" />
        </div>
        <div className="relative z-20 mt-12 flex flex-1 items-end justify-center gap-[1.2vw] pb-[6svh] md:mt-0 md:pl-8" aria-hidden>
          {cartons.map((p) => (
            <div key={p.slug} className="pf-carton w-[14vw] max-w-[190px] md:w-[10.5vw]">
              <Image src={p.image} alt="" width={p.width} height={p.height} sizes="(max-width:768px) 14vw, 9vw" className="product-shadow h-auto w-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Junior — leaf green, playful */}
      <div data-nav="dark" className="pf-juniors relative min-h-[100svh] overflow-hidden bg-paper px-[var(--gutter)] pb-20 pt-28 text-ink">
        <p aria-hidden className="display pointer-events-none absolute inset-x-0 bottom-[-0.06em] text-center text-[27vw] leading-none text-leaf">
          {t("junior.big")}
        </p>
        <Intro family="junior" />
        <div className="relative z-20 mx-auto mt-10 grid max-w-5xl grid-cols-4 items-end gap-[2vw] md:-mt-24 md:pl-[30%]" aria-hidden>
          {juniors.map((p, i) => (
            <div key={p.slug} className="pf-junior" style={{ marginBottom: i % 2 ? "6vh" : 0 }}>
              <div className="pf-junior-bob" style={{ transform: `rotate(${[-8, 6, -4, 9][i]}deg)` }}>
                <Image src={p.image} alt="" width={p.width} height={p.height} sizes="(max-width:768px) 22vw, 14vw" className="product-shadow h-auto w-full" />
              </div>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden>
          <OrangeSlice className="pf-junior-fruit absolute right-[4%] top-[12%] w-[13vw] max-w-[170px]" />
          <PineappleRing className="pf-junior-fruit absolute left-[44%] top-[16%] w-[8vw] max-w-[110px]" />
          <GrapeCluster className="pf-junior-fruit absolute bottom-[28%] left-[6%] hidden w-[8vw] max-w-[110px] md:block" />
          <PeachHalf className="pf-junior-fruit absolute right-[10%] top-[48%] hidden w-[9vw] max-w-[130px] md:block" />
          <Leaf className="pf-junior-fruit absolute left-[30%] top-[40%] w-[9vw] max-w-[140px] rotate-[30deg]" color="#0F5A2A" vein="#1F7A36" />
        </div>
      </div>
    </section>
  );
}
