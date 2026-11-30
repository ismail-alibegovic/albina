"use client";
import { useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { flavours, type Product } from "@/data/products";
import { Blob, FlavourArt } from "@/components/illustrations/Fruit";

/** Full-screen, flavour-specific product hero used by every product page. */
export default function ProductHero({ product: p }: { product: Product }) {
  const t = useTranslations("product");
  const locale = useLocale() as "en" | "bs";
  const f = flavours[p.flavour];
  const ref = useRef<HTMLElement>(null);
  // Line breaks follow the packaging artwork ("SOUR CHERRY / & APPLE", "BITTER / SODA").
  const words =
    p.packName === "SOUR CHERRY & APPLE" ? ["SOUR CHERRY", "& APPLE"] : p.packName === "BITTER SODA" ? ["BITTER", "SODA"] : [p.packName];
  const longest = Math.max(...words.map((w) => w.length));
  const size = `min(${(92 / (longest * 0.56)).toFixed(2)}vw, ${words.length > 1 ? 30 : 46}svh)`;
  const tilt = p.family === "junior" ? -5 : p.family === "carton" ? 6 : -8;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.35 });
        tl.from(".ph-product", { yPercent: 60, rotate: tilt + 20, duration: 1.5, ease: "expo.out" }, 0)
          .from(".ph-word .split-inner", { yPercent: 110, duration: 1.1, stagger: 0.08, ease: "expo.out" }, 0.05)
          .from(".ph-blob", { scale: 0.3, rotate: -90, duration: 1.4, ease: "expo.out" }, 0)
          .from(".ph-art", { scale: 0, rotate: -100, duration: 1.2, stagger: 0.08, ease: "back.out(1.5)" }, 0.2)
          .from(".ph-ui", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.5);
        gsap.to(".ph-float", { y: -14, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
        const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(".ph-word", { yPercent: -30, ease: "none", scrollTrigger: st });
        gsap.to(".ph-product", { yPercent: 14, rotate: tilt - 6, ease: "none", scrollTrigger: st });
        gsap.to(".ph-art", { yPercent: -80, rotate: 60, ease: "none", scrollTrigger: st });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-nav={f.inkIsLight ? "light" : "dark"}
      className="relative h-[100svh] min-h-[640px] overflow-hidden"
      style={{ background: f.color, color: f.ink }}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 w-[min(84vw,74svh)] -translate-x-1/2 -translate-y-1/2" aria-hidden>
        <div className="ph-blob" style={{ color: f.deep }}>
          <Blob variant={(p.slug.length % 3) as 0 | 1 | 2} className="w-full" />
        </div>
      </div>

      <h1 className="ph-word display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center" style={{ fontSize: size }}>
        <span className="sr-only">Albina </span>
        {words.map((w) => (
          <span key={w} className="split-line">
            <span className="split-inner">{w}</span>
          </span>
        ))}
        <span className="sr-only"> {p.volume}</span>
      </h1>

      <div className="ph-art pointer-events-none absolute left-[5%] top-[16%] w-[20vw] min-w-[110px] max-w-[300px]" aria-hidden>
        <FlavourArt flavour={p.flavour} piece={0} className="w-full" />
      </div>
      <div className="ph-art pointer-events-none absolute right-[5%] top-[22%] w-[14vw] min-w-[80px] max-w-[220px]" aria-hidden>
        <FlavourArt flavour={p.flavour} piece={1} className="w-full" />
      </div>
      <div className="ph-art pointer-events-none absolute bottom-[14%] right-[22%] hidden w-[8vw] max-w-[120px] md:block" aria-hidden>
        <FlavourArt flavour={p.flavour} piece={2} className="w-full" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center pt-10">
        <div className="ph-product" style={{ transform: `rotate(${tilt}deg)` }}>
          <div className="ph-float">
            <Image
              src={p.image}
              alt={`Albina ${f.name[locale]} — ${t(`family.${p.family}`)}`}
              width={p.width}
              height={p.height}
              priority
              sizes="(max-width:768px) 50vw, 30svh"
              className={`product-shadow w-auto ${p.family === "junior" ? "h-[56svh] md:h-[68svh]" : "h-[62svh] md:h-[78svh]"}`}
            />
          </div>
        </div>
      </div>

      {/* Front band of the name, so the pack sits inside the letters */}
      <p aria-hidden className="ph-word display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center" style={{ fontSize: size, clipPath: "inset(70% 0 0 0)" }}>
        {words.map((w) => (
          <span key={w} className="split-line">
            <span className="split-inner">{w}</span>
          </span>
        ))}
      </p>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-[var(--gutter)] pb-7 md:pb-10">
        <div className="ph-ui">
          <Link href="/products" className="link-underline text-sm font-semibold">
            ← {t("back")}
          </Link>
          <p className="mt-3 font-display text-2xl font-bold uppercase md:text-3xl">{t(`family.${p.family}`)}</p>
          <p className="text-sm font-semibold opacity-80">{p.packDescriptor}</p>
        </div>
        <p className="ph-ui display text-[clamp(3rem,7vw,6.5rem)]">{p.volume}</p>
      </div>
    </section>
  );
}
