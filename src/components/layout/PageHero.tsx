"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { getProduct } from "@/data/products";
import { OrangeSlice, PineappleRing } from "@/components/illustrations/Fruit";

type Props = { title: string; lead?: string; color: string; light?: boolean; products?: string[] };

/** Compact opening for inner pages: colour block, title, lead and a few packs. */
export default function PageHero({ title, lead, color, light = false, products = [] }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".phx-in", { y: 18, opacity: 0, duration: 0.7, stagger: 0.06, ease: "power3.out", delay: 0.1 });
        gsap.from(".phx-pack", { yPercent: 18, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", delay: 0.15 });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-nav={light ? "light" : "dark"}
      className="relative overflow-hidden px-[var(--gutter)] pb-10 pt-[calc(112px+var(--safe-top))] md:pb-0 md:pt-[calc(140px+var(--safe-top))]"
      style={{ background: color, color: light ? "var(--color-cream)" : "var(--color-ink)" }}
    >
      <div className="relative z-10 grid items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-7 md:pb-14">
          <h1 className="phx-in display text-[clamp(3.2rem,8vw,7.5rem)]">{title}</h1>
          {lead && <p className="phx-in prose-albina mt-5 text-lg font-medium">{lead}</p>}
        </div>
        <div className="flex items-end justify-end gap-[3%] md:col-span-5" aria-hidden>
          {products.map((s, i) => {
            const p = getProduct(s)!;
            const h = p.family === "carton" ? 100 : p.family === "can" ? 88 : 66;
            return (
              <div key={s} className="phx-pack flex h-[clamp(150px,22vw,300px)] items-end">
                <Image src={p.image} alt="" width={p.width} height={p.height} sizes="10vw" className="product-shadow w-auto" style={{ height: `${h}%`, transform: `rotate(${[-4, 3, -2, 4][i % 4]}deg)` }} />
              </div>
            );
          })}
        </div>
      </div>
      <OrangeSlice className="pointer-events-none absolute right-[40%] top-[22%] hidden w-[6vw] max-w-[90px] md:block" aria-hidden />
      <PineappleRing className="pointer-events-none absolute right-[4%] top-[16%] w-[9vw] min-w-[56px] max-w-[130px]" aria-hidden />
    </section>
  );
}
