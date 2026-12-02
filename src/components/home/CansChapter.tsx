"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { chapterProducts, descriptor, flavours, fruitShort, getProduct } from "@/data/products";
import { Blob, FlavourArt } from "@/components/illustrations/Fruit";
import { CustomCursorTarget } from "@/components/ui/custom-cursor";

const POSE = [-6, 5, -4, 6, -5, 4];
const BLOB = [0, 1, 2, 0, 1, 2] as const;

/**
 * Six flavours, one stage. Every flavour layer is rendered; only the selected
 * one is visible. A change runs one short timeline: the old name, details and
 * can leave first, the background follows, then the new can and name arrive,
 * so two names are never on screen together. No pinning, no autoplay.
 */
export default function CansChapter() {
  const t = useTranslations("cans");
  const locale = useLocale() as "en" | "bs";
  const items = chapterProducts.can.map((s) => getProduct(s)!);
  const [active, setActive] = useState(0);
  const shown = useRef(0);
  const busy = useRef<gsap.core.Timeline | null>(null);
  const ref = useRef<HTMLElement>(null);
  const f = flavours[items[active].flavour];

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cc-layer[data-on='true'] .cc-can", {
          y: 80,
          rotate: 10,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%", once: true },
        });
        gsap.from(".cc-thumb", { y: 20, opacity: 0, duration: 0.5, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: ".cc-thumbs", start: "top 92%", once: true } });
      });
    },
    { scope: ref },
  );

  const select = contextSafe((i: number) => {
    if (i === active) return;
    const root = ref.current!;
    const layers = root.querySelectorAll<HTMLElement>(".cc-layer");
    const texts = root.querySelectorAll<HTMLElement>(".cc-text");
    const from = shown.current;
    const a = layers[from];
    const b = layers[i];
    const ta = texts[from];
    const tb = texts[i];
    setActive(i);
    shown.current = i;
    busy.current?.progress(1).kill();

    if (prefersReducedMotion()) {
      gsap.set([a, ta], { autoAlpha: 0 });
      gsap.set([b, tb], { autoAlpha: 1 });
      gsap.set(root, { backgroundColor: flavours[items[i].flavour].color });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    tl.to(ta, { autoAlpha: 0, y: -12, duration: 0.22, ease: "power2.in" }, 0)
      .to(a.querySelector(".cc-can"), { yPercent: -6, rotate: POSE[from] + 6, opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
      .to(a.querySelectorAll(".cc-art, .cc-blob"), { scale: 0.8, opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
      .set(a, { autoAlpha: 0 }, 0.3)
      .to(root, { backgroundColor: flavours[items[i].flavour].color, duration: 0.45, ease: "none" }, 0.1)
      .set(b, { autoAlpha: 1 }, 0.24)
      .fromTo(b.querySelectorAll(".cc-art, .cc-blob"), { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" }, 0.24)
      .fromTo(b.querySelector(".cc-can"), { yPercent: 7, rotate: POSE[i] - 6, opacity: 0 }, { yPercent: 0, rotate: POSE[i], opacity: 1, duration: 0.45, ease: "power3.out" }, 0.26)
      .fromTo(tb, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out" }, 0.3);
    busy.current = tl;
  });

  return (
    <section
      ref={ref}
      id="cans"
      data-nav={f.inkIsLight ? "light" : "dark"}
      className="relative overflow-hidden px-[var(--gutter)] py-[clamp(64px,8vw,112px)] transition-[color] duration-300"
      style={{ backgroundColor: flavours[items[0].flavour].color, color: f.ink }}
      aria-labelledby="cans-title"
    >
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-6">
        {/* heading */}
        <div className="relative z-10 order-1 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="font-display text-lg font-bold uppercase tracking-wide opacity-80">{t("kicker")}</p>
          <h2 id="cans-title" className="sr-only">
            {t("kicker")}
          </h2>
          <p aria-hidden className="display mt-2 text-[clamp(2.2rem,3.6vw,3.4rem)]">
            {t("title")}
          </p>
        </div>

        {/* selected flavour, controls and range link */}
        <div className="relative z-10 order-3 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
          {/* one text block per flavour, only one visible */}
          <div className="grid" aria-live="polite">
            {items.map((p, i) => {
              const fl = flavours[p.flavour];
              const fruit = fruitShort(p);
              return (
                <div key={p.slug} className="cc-text [grid-area:1/1]" style={i === 0 ? undefined : { visibility: "hidden", opacity: 0 }} aria-hidden={i !== active}>
                  <h3 className="display text-[clamp(3rem,6vw,5.5rem)]" style={{ lineHeight: fl.name[locale].length > 10 ? 0.98 : undefined }}>
                    {fl.name[locale]}
                  </h3>
                  <p className="mt-2 text-lg font-semibold">{descriptor(p, locale)}</p>
                  <p className="mt-1 text-sm opacity-85">
                    {p.volume}
                    {fruit ? ` · ${t("fruitContent")} ${fruit}` : ""} · {t("shelfLife")} {t("months")}
                  </p>
                  <Link
                    href={{ pathname: "/products/[slug]", params: { slug: p.slug } }}
                    className="link-underline mt-4 inline-block font-display text-lg font-bold uppercase tracking-wide"
                    tabIndex={i === active ? 0 : -1}
                  >
                    {t("details")} →
                  </Link>
                </div>
              );
            })}
          </div>

          {/* flavour controls: real can thumbnails with labels */}
          <div role="group" aria-label={t("choose")} className="cc-thumbs mt-6 grid grid-cols-6 gap-1.5 sm:gap-2">
            {items.map((p, i) => {
              const on = i === active;
              const name = flavours[p.flavour].name[locale];
              return (
                <CustomCursorTarget key={p.slug} className="size-auto w-full min-w-0 text-inherit hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-pressed={on}
                    aria-label={name}
                    className="cc-thumb tap-target group flex w-full min-w-0 flex-col items-center gap-1.5 rounded-xl py-2 outline-offset-2 transition-colors duration-300"
                    style={{ background: on ? "rgb(255 255 255 / 0.22)" : "transparent" }}
                  >
                    <Image
                      src={p.image}
                      alt=""
                      width={p.width}
                      height={p.height}
                      sizes="40px"
                      loading="lazy"
                      className={`h-[64px] w-auto transition-transform duration-300 sm:h-[76px] ${on ? "-translate-y-1" : "group-hover:-translate-y-1"}`}
                    />
                    <span className={`max-w-full truncate px-0.5 text-[0.68rem] font-semibold leading-tight sm:text-xs ${on ? "underline decoration-2 underline-offset-4" : "opacity-80"}`}>{name}</span>
                  </button>
                </CustomCursorTarget>
              );
            })}
          </div>

          <Link href={{ pathname: "/products", query: { family: "can" } }} className="btn mt-7" style={{ "--btn-bg": f.ink, "--btn-fg": f.color, "--btn-dot": "var(--color-cream)" } as React.CSSProperties}>
            {t("cta")}
            <span className="btn-dot" />
          </Link>
        </div>

        {/* can stage */}
        <div className="relative order-2 mx-auto aspect-[1/1] w-full lg:order-none max-w-[400px] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:h-[min(70svh,640px)] lg:max-w-none" aria-hidden>
          {items.map((p, i) => {
            const fl = flavours[p.flavour];
            return (
              <div key={p.slug} className="cc-layer absolute inset-0" data-on={i === active} style={i === 0 ? undefined : { visibility: "hidden", opacity: 0 }}>
                <div className="cc-blob absolute left-1/2 top-1/2 w-[88%] max-w-[560px] -translate-x-1/2 -translate-y-1/2" style={{ color: fl.deep }}>
                  <Blob variant={BLOB[i]} className="w-full" />
                </div>
                <div className="cc-art absolute right-[4%] top-[6%] w-[22%] max-w-[170px]">
                  <FlavourArt flavour={p.flavour} piece={0} className="w-full" />
                </div>
                <div className="cc-art absolute bottom-[8%] left-[6%] w-[14%] max-w-[110px]">
                  <FlavourArt flavour={p.flavour} piece={1} className="w-full" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="cc-can h-[86%]" style={{ transform: `rotate(${POSE[i]}deg)` }}>
                    <Image
                      src={p.image}
                      alt=""
                      width={p.width}
                      height={p.height}
                      loading="lazy"
                      sizes="(max-width:1024px) 40vw, 22vw"
                      className="product-shadow h-full w-auto"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
