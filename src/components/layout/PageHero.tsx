"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { getProduct } from "@/data/products";
import TextReveal from "@/components/motion/TextReveal";
import { Leaf, OrangeSlice, PineappleRing } from "@/components/illustrations/Fruit";

type Props = {
  title: string;
  lead?: string;
  color: string;
  ink?: string;
  light?: boolean;
  products?: string[];
};

/** Shared opening for inner pages: flavour block, oversized title, a small product line-up. */
export default function PageHero({ title, lead, color, ink = "var(--color-ink)", light = false, products = [] }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".phx-pack", { yPercent: 70, rotate: (i) => (i % 2 ? 25 : -25), duration: 1.4, stagger: 0.08, ease: "expo.out", delay: 0.3 });
        gsap.from(".phx-art", { scale: 0, rotate: -90, duration: 1.2, stagger: 0.1, ease: "back.out(1.5)", delay: 0.5 });
        gsap.from(".phx-lead", { y: 24, autoAlpha: 0, duration: 0.9, delay: 0.6 });
        gsap.to(".phx-row", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 } });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} data-nav={light ? "light" : "dark"} className="relative overflow-hidden px-[var(--gutter)] pb-0 pt-[clamp(120px,16vw,200px)]" style={{ background: color, color: ink }}>
      <TextReveal as="h1" immediate delay={0.2} className="display relative z-10 text-[clamp(4rem,14vw,14rem)]" lines={[title]} />
      {lead && <p className="phx-lead prose-albina relative z-10 mt-6 max-w-xl text-lg font-medium">{lead}</p>}
      <div className="phx-row relative z-10 mt-10 flex items-end justify-end gap-[2vw] md:-mt-24" aria-hidden>
        {products.map((s, i) => {
          const p = getProduct(s)!;
          return (
            <div key={s} className="phx-pack w-[18vw] max-w-[170px] md:w-[10vw]" style={{ marginBottom: `-${4 + (i % 2) * 5}vw` }}>
              <Image src={p.image} alt="" width={p.width} height={p.height} priority={i < 2} sizes="(max-width:768px) 18vw, 10vw" className="product-shadow h-auto w-full" style={{ transform: `rotate(${[-6, 5, -3, 7][i % 4]}deg)` }} />
            </div>
          );
        })}
      </div>
      <OrangeSlice className="phx-art pointer-events-none absolute right-[30%] top-[18%] hidden w-[9vw] max-w-[140px] md:block" aria-hidden />
      <PineappleRing className="phx-art pointer-events-none absolute right-[6%] top-[14%] w-[13vw] min-w-[70px] max-w-[190px]" aria-hidden />
      <Leaf className="phx-art pointer-events-none absolute right-[16%] top-[34%] hidden w-[10vw] max-w-[150px] rotate-[140deg] md:block" color="#0F5A2A" vein="#1F7A36" aria-hidden />
    </section>
  );
}
