"use client";
import { useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { descriptor, displayLines, flavours, type Product } from "@/data/products";
import { Blob, FlavourArt } from "@/components/illustrations/Fruit";
import BackToCatalog from "./BackToCatalog";

/** Flavour-coloured product hero: the name reads first, the pack stands beside it. */
export default function ProductHero({ product: p }: { product: Product }) {
  const t = useTranslations("product");
  const locale = useLocale() as "en" | "bs";
  const f = flavours[p.flavour];
  const ref = useRef<HTMLElement>(null);
  const name = f.name[locale];
  const lines = displayLines(name.toUpperCase(), 9);
  const longest = Math.max(...lines.map((l) => l.length));
  const size = `min(${(50 / (longest * 0.54)).toFixed(2)}vw, ${lines.length > 1 ? 17 : 24}svh)`;
  const sizeMobile = `min(${(90 / (longest * 0.54)).toFixed(2)}vw, 5.5rem)`;
  const tilt = p.family === "junior" ? -4 : p.family === "carton" ? 4 : -6;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({ delay: 0.15 })
          .from(".ph-product", { yPercent: 8, rotate: tilt + 6, opacity: 0, duration: 0.9, ease: "power3.out" }, 0)
          .from(".ph-line", { yPercent: 40, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0.05)
          .from(".ph-blob", { scale: 0.85, opacity: 0, duration: 0.9, ease: "power3.out" }, 0)
          .from(".ph-art", { scale: 0.6, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0.15)
          .from(".ph-ui", { y: 14, opacity: 0, duration: 0.6, stagger: 0.05 }, 0.3);
        gsap.to(".ph-float", { y: -8, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-nav={f.inkIsLight ? "light" : "dark"}
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-[var(--gutter)] pb-8 pt-[calc(96px+var(--safe-top))] md:block md:min-h-[640px] md:pb-0 md:pt-0 md:h-[100svh]"
      style={{ background: f.color, color: f.ink }}
    >
      {/* text */}
      <div className="relative z-20 md:absolute md:left-[var(--gutter)] md:top-1/2 md:max-w-[50vw] md:-translate-y-1/2">
        <BackToCatalog slug={p.slug} label={t("back")} className="ph-ui link-underline relative z-10 text-sm font-semibold" />
        <h1 className="display mt-4 md:mt-6" style={{ lineHeight: lines.length > 1 ? 0.98 : undefined }}>
          <span className="sr-only">Albina </span>
          <span className="block md:hidden" style={{ fontSize: sizeMobile }} aria-hidden>
            {lines.map((l) => (
              <span key={l} className="ph-line block whitespace-nowrap">{l}</span>
            ))}
          </span>
          <span className="hidden md:block" style={{ fontSize: size }} aria-hidden>
            {lines.map((l) => (
              <span key={l} className="ph-line block whitespace-nowrap">{l}</span>
            ))}
          </span>
          <span className="sr-only">
            {name}, {t(`family.${p.family}`)} {p.volume}
          </span>
        </h1>
        <p className="ph-ui mt-4 font-display text-2xl font-bold uppercase md:text-3xl">
          {t(`family.${p.family}`)}, {p.volume}
        </p>
        <p className="ph-ui text-base font-semibold opacity-85">{descriptor(p, locale)}</p>
      </div>

      {/* product */}
      <div className="relative z-10 mt-4 flex min-h-[46svh] flex-1 items-center justify-center md:absolute md:inset-y-0 md:left-[52%] md:right-0 md:mt-0">
        <div className="ph-blob pointer-events-none absolute left-1/2 top-1/2 w-[min(86vw,46svh)] -translate-x-1/2 -translate-y-1/2 md:w-[min(42vw,70svh)]" style={{ color: f.deep }} aria-hidden>
          <Blob variant={(p.slug.length % 3) as 0 | 1 | 2} className="w-full" />
        </div>
        <div className="ph-art pointer-events-none absolute right-[2%] top-[4%] w-[24%] max-w-[200px] md:right-[6%] md:top-[16%] md:w-[18%]" aria-hidden>
          <FlavourArt flavour={p.flavour} piece={0} className="w-full" />
        </div>
        <div className="ph-art pointer-events-none absolute bottom-[8%] left-[6%] w-[16%] max-w-[130px] md:bottom-[14%] md:left-[10%] md:w-[11%]" aria-hidden>
          <FlavourArt flavour={p.flavour} piece={1} className="w-full" />
        </div>
        <div className="ph-product relative" style={{ transform: `rotate(${tilt}deg)` }}>
          <div className="ph-float">
            <Image
              src={p.image}
              alt={`Albina ${name}, ${t(`family.${p.family}`)} ${p.volume}`}
              width={p.width}
              height={p.height}
              priority
              sizes="(max-width:768px) 40vw, 28svh"
              className={`product-shadow w-auto ${p.family === "junior" ? "h-[38svh] md:h-[56svh]" : "h-[44svh] md:h-[70svh]"}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
