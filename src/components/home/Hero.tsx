"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { getProduct } from "@/data/products";
import { Leaf, OrangeSlice, OrangeWhole } from "@/components/illustrations/Fruit";

/**
 * Scene 03 — Hero. Orange is the opening flavour; the background matches the
 * first scene of the flavour sequence so the two read as one continuous stage.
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
        const tl = gsap.timeline({ paused: true, delay: intro ? 0 : 0.1 });
        tl.from(".h-can", { yPercent: 55, rotate: 18, scale: 0.85, duration: 1.6, ease: "expo.out" }, 0)
          .fromTo(".h-line .split-inner", { y: 0, yPercent: 110, rotate: 4 }, { y: 0, yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, 0.1)
          .from(".h-pop", { scale: 0, rotate: -60, duration: 1.3, stagger: 0.07, ease: "back.out(1.4)" }, 0.25)
          .from(".h-ui", { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.6);

        if (intro) window.addEventListener("albina:intro-done", () => tl.play(), { once: true });
        else tl.play();
        // Start slightly before the intro ends so the reveal overlaps the fade-out.
        const early = window.setTimeout(() => intro && tl.play(), 1600);

        // Idle float — the can never sits completely still.
        gsap.to(".h-float", { y: -14, rotate: "+=1.5", duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.utils.toArray<HTMLElement>(".h-drift").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 18 : -18, rotate: i % 2 ? 10 : -10, duration: 3 + i * 0.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });

        // Scroll out: layers separate at different speeds.
        const st = { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(".h-text", { yPercent: -35, ease: "none", scrollTrigger: st });
        gsap.to(".h-can", { yPercent: 18, scale: 1.08, ease: "none", scrollTrigger: st });
        gsap.to(".h-fg", { yPercent: -70, xPercent: 20, rotate: 40, ease: "none", scrollTrigger: st });
        gsap.to(".h-bg", { yPercent: 25, ease: "none", scrollTrigger: st });

        // Pointer parallax on devices with a fine pointer.
        if (window.matchMedia("(pointer: fine)").matches) {
          const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
            d: Number(el.dataset.depth),
            x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" }),
          }));
          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            layers.forEach((l) => {
              l.x(nx * l.d * 60);
              l.y(ny * l.d * 40);
            });
          };
          root.addEventListener("pointermove", onMove);
          return () => {
            root.removeEventListener("pointermove", onMove);
            window.clearTimeout(early);
          };
        }
        return () => window.clearTimeout(early);
      });
    },
    { scope: ref },
  );

  const onCta = () => {
    const fx = document.getElementById("flavours");
    if (fx) scrollToTarget(fx);
  };

  return (
    <section ref={ref} data-nav="dark" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-orange text-ink" aria-labelledby="hero-title">
      {/* Background fruit */}
      <div className="h-bg pointer-events-none absolute inset-0" aria-hidden>
        <div data-depth="0.3" className="absolute left-1/2 top-1/2 w-[min(78vw,78svh)] -translate-x-[38%] -translate-y-[44%]">
          <OrangeWhole className="h-pop w-full" skin="#F06A0E" shade="#E85D0C" />
        </div>
        <div data-depth="0.5" className="absolute left-[6%] top-[14%] w-[16vw] min-w-[90px] max-w-[220px]">
          <Leaf className="h-drift h-pop w-full -rotate-12" color="#0F5A2A" vein="#1F7A36" />
        </div>
      </div>

      {/* Oversized headline behind the product */}
      <h1 id="hero-title" className="reveal-pending h-text display absolute inset-x-0 top-[17svh] z-10 px-[var(--gutter)] whitespace-nowrap text-[clamp(4.2rem,21vw,24rem)] md:top-[12svh] md:text-[min(19vw,24rem)]">
        <span className="h-line split-line">
          <span className="split-inner">{lines[0]}</span>
        </span>
        <span className="h-line split-line md:text-right">
          <span className="split-inner">{lines[1]}</span>
        </span>
      </h1>

      {/* Product */}
      <div className="absolute inset-x-0 bottom-[-6svh] z-20 flex justify-end pr-[4vw] md:bottom-[-6svh] md:justify-center md:pr-0">
        <div data-depth="0.15" className="h-can">
          <div className="h-float -rotate-[7deg]">
            <Image
              src={can.image}
              alt={t("canLabel")}
              width={can.width}
              height={can.height}
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 60vw, 34svh"
              className="product-shadow h-[64svh] w-auto md:h-[88svh]"
            />
          </div>
        </div>
      </div>

      {/* Foreground fruit, overlapping the can */}
      <div className="pointer-events-none absolute inset-0 z-30" aria-hidden>
        <div data-depth="0.9" className="h-fg absolute bottom-[-9svh] right-[-10vw] w-[min(52vw,62svh)] md:right-[6vw] md:w-[min(34vw,52svh)]">
          <OrangeSlice className="h-pop h-drift w-full" />
        </div>
        <div data-depth="1.2" className="h-fg absolute right-[12vw] top-[18svh] hidden w-[7vw] max-w-[110px] md:block">
          <OrangeSlice className="h-pop h-drift w-full" flesh="#FFB43A" />
        </div>
        <div data-depth="0.7" className="absolute bottom-[26svh] left-[18vw] hidden w-[12vw] max-w-[180px] md:block">
          <Leaf className="h-pop h-drift w-full rotate-[150deg]" color="#0F3B22" vein="#1F5A34" />
        </div>
      </div>

      {/* Supporting copy */}
      <div className="absolute inset-x-0 bottom-0 z-40 flex flex-col gap-5 px-[var(--gutter)] pb-7 md:flex-row md:items-end md:justify-between md:pb-10">
        <div className="h-ui max-w-[52vw] md:max-w-xs">
          <p className="text-[0.98rem] font-medium leading-snug md:text-lg">{t("lead")}</p>
        </div>
        <button type="button" onClick={onCta} className="h-ui btn self-start md:self-auto">
          {t("cta")}
          <span className="btn-dot" />
        </button>
      </div>
    </section>
  );
}
