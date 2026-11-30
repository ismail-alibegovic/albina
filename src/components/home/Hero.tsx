"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { getProduct } from "@/data/products";
import { Leaf, OrangeSlice, OrangeWhole } from "@/components/illustrations/Fruit";

/**
 * Hero. The headline reads first; the can sits to the right and only grazes
 * the end of the second line. On phones the same elements stack in normal
 * flow (headline → copy + CTAs → can) so nothing can collide.
 */
export default function Hero() {
  const t = useTranslations("hero");
  const can = getProduct("orange-330ml")!;
  const ref = useRef<HTMLElement>(null);
  const lines = t.raw("headline") as string[];

  useGSAP(
    () => {
      const root = ref.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = document.documentElement.classList.contains("show-intro");
        const tl = gsap.timeline({ paused: true });
        tl.fromTo(".h-line .split-inner", { y: 0, yPercent: 105 }, { y: 0, yPercent: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0)
          .from(".h-can", { yPercent: 10, rotate: 6, opacity: 0, duration: 1.1, ease: "power3.out" }, 0.1)
          .from(".h-pop", { scale: 0.6, opacity: 0, duration: 0.9, stagger: 0.06, ease: "power3.out" }, 0.2)
          .from(".h-ui", { y: 16, opacity: 0, duration: 0.7, stagger: 0.06 }, 0.35);
        const play = () => tl.play();
        if (intro) window.addEventListener("albina:intro-done", play, { once: true });
        else play();
        // Never leave the hero hidden if the intro event is missed.
        const safety = window.setTimeout(play, 1800);

        gsap.to(".h-float", { y: -8, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });

        const st = { trigger: root, start: "top top", end: "bottom top", scrub: 0.5 };
        gsap.to(".h-copy", { yPercent: -12, ease: "none", scrollTrigger: st });
        gsap.to(".h-stage", { yPercent: 8, ease: "none", scrollTrigger: st });

        // Very gentle pointer parallax, desktop pointers only.
        let cleanupPointer = () => {};
        if (window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) {
          const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", root).map((el) => ({
            d: Number(el.dataset.depth),
            x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
          }));
          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            layers.forEach((l) => {
              l.x(nx * l.d * 18);
              l.y(ny * l.d * 12);
            });
          };
          root.addEventListener("pointermove", onMove);
          cleanupPointer = () => root.removeEventListener("pointermove", onMove);
        }
        return () => {
          window.clearTimeout(safety);
          window.removeEventListener("albina:intro-done", play);
          cleanupPointer();
        };
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-nav="dark"
      className="relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-orange text-ink lg:block lg:min-h-[640px]"
      aria-labelledby="hero-title"
    >
      {/* Copy */}
      <div className="h-copy relative z-20 px-[var(--gutter)] pt-[96px] lg:absolute lg:left-0 lg:top-[17svh] lg:pt-0">
        <h1 id="hero-title" className="reveal-pending display whitespace-nowrap text-[clamp(3.6rem,18.5vw,7rem)] lg:text-[min(11.5vw,25svh)]">
          {lines.map((l) => (
            <span key={l} className="h-line split-line">
              <span className="split-inner">{l}</span>
            </span>
          ))}
        </h1>
        <p className="h-ui relative z-10 mt-5 max-w-[30rem] text-[1rem] font-medium leading-snug lg:mt-7 lg:text-lg">{t("lead")}</p>
        <div className="h-ui relative z-10 mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
          <Link href="/products" className="btn">
            {t("cta")}
            <span className="btn-dot" />
          </Link>
          <Link href="/partners" className="link-underline font-semibold">
            {t("partners")}
          </Link>
        </div>
      </div>

      {/* Product stage */}
      <div className="h-stage relative z-10 min-h-0 flex-1 lg:absolute lg:bottom-0 lg:right-[9vw] lg:top-[12svh] lg:w-[min(34vw,60svh)]">
        <div data-depth="0.4" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[min(78%,92vw)] -translate-x-1/2 -translate-y-1/2 lg:h-auto lg:w-[115%]" aria-hidden>
          <OrangeWhole className="h-pop h-full w-full" skin="#F06A0E" shade="#E85D0C" />
        </div>
        <div data-depth="0.8" className="pointer-events-none absolute left-[8%] top-[4%] w-[22%] max-w-[150px] lg:left-[-6%] lg:top-[6%]" aria-hidden>
          <Leaf className="h-pop w-full -rotate-[20deg]" color="#0F5A2A" vein="#1F7A36" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center py-3 lg:items-end lg:pb-[5svh] lg:pt-0">
          <div data-depth="0.25" className="h-can flex h-full items-center justify-center lg:h-auto">
            <div className="h-float h-full -rotate-[6deg] lg:h-auto">
              <Image
                src={can.image}
                alt={t("canLabel")}
                width={can.width}
                height={can.height}
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 40vw, 26svh"
                className="product-shadow h-full max-h-[56svh] w-auto lg:h-[72svh] lg:max-h-none"
              />
            </div>
          </div>
        </div>
        <div data-depth="1" className="pointer-events-none absolute bottom-[6%] right-[6%] w-[30%] max-w-[190px] lg:bottom-[4svh] lg:right-[-8%] lg:w-[38%]" aria-hidden>
          <OrangeSlice className="h-pop w-full" />
        </div>
        <div data-depth="1.2" className="pointer-events-none absolute right-[2%] top-[2%] hidden w-[16%] max-w-[90px] lg:block" aria-hidden>
          <OrangeSlice className="h-pop w-full" flesh="#FFB43A" />
        </div>
      </div>
    </section>
  );
}
