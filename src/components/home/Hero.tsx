"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { getProduct, type Product } from "@/data/products";
import { Leaf, OrangeSlice, PineappleRing } from "@/components/illustrations/Fruit";

/**
 * One pack from each family, art-directed on a cream stage:
 * the 1 L carton stands behind, the can leans in from the left and the Junior
 * carton sits in front on the right. Sizes are expressed as a share of the
 * stage height so the relationship holds at every width.
 */
type Placement = { slug: string; left: string; height: string; bottom: string; rotate: number; z: number; depth: number };
const PACKS: Placement[] = [
  { slug: "apple-100-1l", left: "31%", height: "88%", bottom: "9%", rotate: 2, z: 1, depth: 0.5 },
  { slug: "red-grape-330ml", left: "5%", height: "62%", bottom: "5%", rotate: -7, z: 2, depth: 0.8 },
  { slug: "junior-orange-200ml", left: "61%", height: "50%", bottom: "3%", rotate: 5, z: 3, depth: 1.1 },
];

function Pack({ p, place, priority }: { p: Product; place: Placement; priority: boolean }) {
  return (
    <div
      className="hx-pack pre-hide absolute"
      data-depth={place.depth}
      style={{ left: place.left, bottom: place.bottom, height: place.height, zIndex: place.z, aspectRatio: `${p.width} / ${p.height}` }}
    >
      <div className="h-full w-full" style={{ transform: `rotate(${place.rotate}deg)` }}>
        <Image
          src={p.image}
          alt=""
          width={p.width}
          height={p.height}
          priority={priority}
          sizes="(max-width: 1024px) 30vw, 16vw"
          className="product-shadow h-full w-full object-contain"
        />
      </div>
    </div>
  );
}

export default function Hero() {
  const t = useTranslations("hero");
  const ref = useRef<HTMLElement>(null);
  const lines = t.raw("headline") as string[];

  useGSAP(
    () => {
      const root = ref.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.05 });
        tl.fromTo(".hx-line .split-inner", { y: 0, yPercent: 105, rotate: 0 }, { y: 0, yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.08, ease: "expo.out" }, 0)
          .fromTo(".hx-shape", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power3.out" }, 0.05)
          .fromTo(".hx-pack", { y: 70, rotate: (i) => [6, -8, 10][i] ?? 0, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out" }, 0.12)
          .fromTo(".hx-ui", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06 }, 0.3);
        // the CSS fail-safe animation must not fight GSAP once it has taken over
        gsap.set(".pre-hide, .reveal-pending .split-inner", { animation: "none" });

        // Restrained depth on scroll: front packs move a little more than the back one.
        gsap.utils.toArray<HTMLElement>(".hx-pack", root).forEach((el) => {
          const d = Number(el.dataset.depth);
          gsap.to(el, { yPercent: -10 * d, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.5 } });
        });

        if (window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) {
          const layers = gsap.utils.toArray<HTMLElement>(".hx-pack, .hx-shape", root).map((el) => ({
            d: Number(el.dataset.depth ?? 0.3),
            x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
          }));
          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            layers.forEach((l) => l.x(nx * l.d * 14));
          };
          root.addEventListener("pointermove", onMove);
          return () => root.removeEventListener("pointermove", onMove);
        }
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      data-nav="dark"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cream text-ink lg:block lg:h-[100svh] lg:min-h-[680px]"
      aria-labelledby="hero-title"
    >
      {/* Copy */}
      <div className="relative z-20 px-[var(--gutter)] pt-[calc(92px+var(--safe-top))] lg:absolute lg:left-0 lg:top-1/2 lg:w-[50vw] lg:-translate-y-1/2 lg:pt-0">
        <h1 id="hero-title" className="reveal-pending display whitespace-nowrap text-[clamp(3.4rem,17vw,7rem)] lg:text-[min(8.6vw,19svh)]">
          {lines.map((l) => (
            <span key={l} className="hx-line split-line">
              <span className="split-inner">{l}</span>
            </span>
          ))}
        </h1>
        <p className="hx-ui pre-hide relative z-10 mt-4 max-w-[30rem] text-[0.98rem] font-medium leading-snug lg:mt-7 lg:text-lg">{t("lead")}</p>
        <div className="hx-ui pre-hide relative z-10 mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
          <Link href="/products" className="btn">
            {t("cta")}
            <span className="btn-dot" />
          </Link>
          <Link href="/partners" className="link-underline text-[0.95rem] font-semibold opacity-80 hover:opacity-100">
            {t("partners")}
          </Link>
        </div>
      </div>

      {/* Product stage */}
      <div
        className="relative z-10 mx-auto mt-4 h-[clamp(320px,48svh,470px)] w-[min(100%,430px)] flex-none lg:absolute lg:bottom-[5svh] lg:right-[5vw] lg:mt-0 lg:h-[min(76svh,720px)] lg:w-[min(42vw,690px)]"
        role="img"
        aria-label={t("packsLabel")}
      >
        {/* connecting shapes */}
        <span aria-hidden data-depth="0.25" className="hx-shape pre-hide absolute bottom-[6%] left-[10%] aspect-square w-[78%] rounded-full bg-pineapple" />
        <span aria-hidden data-depth="0.15" className="hx-shape pre-hide absolute bottom-[3%] left-[2%] h-[3%] w-[96%] rounded-full bg-ink/10" />
        <span aria-hidden data-depth="0.6" className="hx-shape pre-hide absolute right-[2%] top-[14%] w-[15%]">
          <PineappleRing className="w-full" />
        </span>
        <span aria-hidden data-depth="0.9" className="hx-shape pre-hide absolute left-[4%] top-[18%] w-[17%]">
          <Leaf className="w-full -rotate-[24deg]" color="#1F6B2E" vein="#2F8A3C" />
        </span>
        <span aria-hidden data-depth="1.2" className="hx-shape pre-hide absolute -bottom-[3%] -right-[4%] z-[4] w-[15%]">
          <OrangeSlice className="w-full" />
        </span>
        {PACKS.map((place) => (
          <Pack key={place.slug} p={getProduct(place.slug)!} place={place} priority />
        ))}
      </div>
    </section>
  );
}
