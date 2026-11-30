"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { displayLines, flavours, fruitShort, getProduct, sequenceSlugs, type Product } from "@/data/products";
import { Blob, FlavourArt } from "@/components/illustrations/Fruit";

type Loc = "en" | "bs";

/** Per-flavour pose so consecutive cans never sit identically. */
const POSE = [-7, 6, -5, 7, -6, 5];
const BLOB = [0, 1, 2, 0, 1, 2] as const;

/**
 * Timeline units. Each flavour holds for HOLD, then a TRANS-long hand-over.
 * Labels sit in the middle of each hold, so clicking the index lands on a
 * stable frame. Scroll distance is UNIT_VH of viewport height per unit.
 */
const HOLD = 1.4;
const TRANS = 0.8;
const UNIT_VH = 0.26;

function useItems() {
  return sequenceSlugs.map((s) => getProduct(s)!) as Product[];
}

function wordSize(lines: string[], widthVw: number, maxSvh: number) {
  const longest = Math.max(...lines.map((l) => l.length));
  return `min(${(widthVw / (longest * 0.54)).toFixed(2)}vw, ${maxSvh}svh)`;
}

/* ───────────────────────────────────────── Desktop: pinned, scrubbed */

function DesktopSequence() {
  const t = useTranslations("flavours");
  const locale = useLocale() as Loc;
  const items = useItems();
  const n = items.length;
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const trigRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const sec = root.current!;
        const st = stage.current!;
        const host = sec.closest<HTMLElement>("section")!;
        const scenes = gsap.utils.toArray<HTMLElement>(".fx-scene", sec);
        const sceneInk = scenes.map((s) => s.dataset.nav ?? "dark");
        scenes.forEach((s) => s.removeAttribute("data-nav"));
        sec.classList.add("is-enhanced");
        setEnhanced(true);

        const q = (s: HTMLElement, sel: string) => s.querySelectorAll<HTMLElement>(sel);
        scenes.forEach((s, i) => {
          if (i === 0) return;
          gsap.set(q(s, ".fx-can"), { yPercent: 8, rotate: POSE[i] - 6, scale: 0.94, autoAlpha: 0 });
          gsap.set(q(s, ".fx-word"), { yPercent: 30, autoAlpha: 0 });
          gsap.set(q(s, ".fx-blob"), { scale: 0.85, autoAlpha: 0 });
          gsap.set(q(s, ".fx-art"), { scale: 0.6, autoAlpha: 0 });
          gsap.set(q(s, ".fx-copy"), { y: 12, autoAlpha: 0 });
        });
        gsap.set(st, { backgroundColor: flavours[items[0].flavour].color });

        const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
        for (let i = 0; i < n; i++) tl.addLabel(`s${i}`, i * (HOLD + TRANS) + HOLD / 2);
        for (let i = 0; i < n - 1; i++) {
          const a = scenes[i];
          const b = scenes[i + 1];
          const t0 = i * (HOLD + TRANS) + HOLD;
          const T = TRANS;
          // Leave: short, contained movement. Old name is gone before the new one arrives.
          tl.to(q(a, ".fx-word"), { yPercent: -30, autoAlpha: 0, duration: 0.32 * T, ease: "power2.in" }, t0)
            .to(q(a, ".fx-copy"), { y: -12, autoAlpha: 0, duration: 0.3 * T, ease: "power2.in" }, t0)
            .to(q(a, ".fx-art"), { scale: 0.6, autoAlpha: 0, duration: 0.35 * T, ease: "power2.in" }, t0)
            .to(q(a, ".fx-can"), { yPercent: -7, rotate: POSE[i] + 7, scale: 0.94, autoAlpha: 0, duration: 0.45 * T, ease: "power2.in" }, t0)
            .to(q(a, ".fx-blob"), { scale: 0.85, autoAlpha: 0, duration: 0.45 * T, ease: "power2.in" }, t0)
            // Background follows the hand-over through its middle.
            .to(st, { backgroundColor: flavours[items[i + 1].flavour].color, duration: 0.5 * T, ease: "none" }, t0 + 0.2 * T)
            // Enter: the new can arrives as the old one is almost gone.
            .to(q(b, ".fx-blob"), { scale: 1, autoAlpha: 1, duration: 0.45 * T, ease: "power2.out" }, t0 + 0.35 * T)
            .to(q(b, ".fx-can"), { yPercent: 0, rotate: POSE[i + 1], scale: 1, autoAlpha: 1, duration: 0.5 * T, ease: "power3.out" }, t0 + 0.38 * T)
            .to(q(b, ".fx-word"), { yPercent: 0, autoAlpha: 1, duration: 0.42 * T, ease: "power3.out" }, t0 + 0.42 * T)
            .to(q(b, ".fx-art"), { scale: 1, autoAlpha: 1, duration: 0.42 * T, ease: "power3.out" }, t0 + 0.52 * T)
            .to(q(b, ".fx-copy"), { y: 0, autoAlpha: 1, duration: 0.35 * T, ease: "power2.out" }, t0 + 0.62 * T);
        }
        tl.to({}, { duration: 0.0001 }, (n - 1) * (HOLD + TRANS) + HOLD);
        const total = tl.duration();

        const trig = ScrollTrigger.create({
          trigger: sec,
          start: "top top",
          end: () => `+=${window.innerHeight * total * UNIT_VH}`,
          pin: st,
          scrub: 0.5,
          animation: tl,
          invalidateOnRefresh: true,
          // No snapping while a flavour is on screen, so scrolling always feels direct.
          // Only if the visitor stops in the middle of a hand-over does it finish that
          // hand-over in the direction they were already scrolling (never backwards).
          snap: {
            snapTo: (value, self) => {
              const time = value * total;
              const cycle = HOLD + TRANS;
              const k = Math.floor(time / cycle);
              const inCycle = time - k * cycle;
              if (inCycle <= HOLD || k >= n - 1) return value;
              const dir = self?.direction ?? 1;
              const targetTime = dir > 0 ? (k + 1) * cycle + 0.05 : k * cycle + HOLD - 0.05;
              return Math.min(1, Math.max(0, targetTime / total));
            },
            delay: 0.12,
            duration: { min: 0.15, max: 0.45 },
            ease: "power2.out",
          },
          onUpdate: (self) => {
            const time = self.progress * total;
            const idx = Math.min(n - 1, Math.max(0, Math.floor((time + TRANS / 2) / (HOLD + TRANS))));
            setActive((prev) => (prev === idx ? prev : idx));
            const ink = flavours[items[idx].flavour].inkIsLight ? "light" : "dark";
            if (host.dataset.nav !== ink) host.dataset.nav = ink;
          },
        });
        trigRef.current = trig;

        return () => {
          trigRef.current = null;
          sec.classList.remove("is-enhanced");
          scenes.forEach((s, i) => (s.dataset.nav = sceneInk[i]));
          host.dataset.nav = "dark";
          setEnhanced(false);
          setActive(0);
        };
      });
    },
    { scope: root },
  );

  const goTo = (i: number) => {
    const trig = trigRef.current;
    if (!trig) return;
    const tl = trig.animation as gsap.core.Timeline;
    const y = trig.start + (trig.end - trig.start) * (tl.labels[`s${i}`] / tl.duration());
    scrollToTarget(y);
  };
  const skip = () => {
    const el = document.getElementById("ponuda");
    if (el) scrollToTarget(el);
  };

  const ink = flavours[items[active].flavour].ink;

  return (
    <div ref={root} className="fx hidden lg:block">
      <div ref={stage} className="fx-stage relative">
        {items.map((p, i) => {
          const f = flavours[p.flavour];
          const name = f.name[locale].toUpperCase();
          const lines = displayLines(name);
          const size = wordSize(lines, 52, lines.length > 1 ? 20 : 28);
          const fruit = fruitShort(p);
          const wordLines = (
            <>
              {lines.map((l) => (
                <span key={l} className="block whitespace-nowrap">
                  {l}
                </span>
              ))}
            </>
          );
          return (
            <article
              key={p.slug}
              className="fx-scene overflow-hidden"
              style={{ background: f.color, color: f.ink }}
              data-nav={f.inkIsLight ? "light" : "dark"}
              aria-label={f.name[locale]}
            >
              {/* blob behind the can */}
              <div className="pointer-events-none absolute left-[67%] top-1/2 w-[min(46vw,70svh)] -translate-x-1/2 -translate-y-1/2" aria-hidden>
                <div className="fx-blob" style={{ color: f.deep }}>
                  <Blob variant={BLOB[i]} className="w-full" />
                </div>
              </div>

              {/* fruit: kept to the right, away from the text column */}
              <div className="fx-art pointer-events-none absolute right-[4%] top-[15%] w-[12vw] max-w-[190px]" aria-hidden>
                <FlavourArt flavour={p.flavour} piece={0} className="w-full" />
              </div>
              <div className="fx-art pointer-events-none absolute left-[50%] top-[12%] w-[6vw] max-w-[100px]" aria-hidden>
                <FlavourArt flavour={p.flavour} piece={1} className="w-full" />
              </div>

              {/* name: behind the can */}
              <h3 className="fx-word display absolute left-[var(--gutter)] top-[44%] -translate-y-1/2" style={{ fontSize: size, lineHeight: lines.length > 1 ? 0.98 : undefined }}>
                <span className="sr-only">{f.name[locale]}</span>
                <span aria-hidden>{wordLines}</span>
              </h3>

              {/* can */}
              <div className="pointer-events-none absolute left-[67%] top-[47%] -translate-x-1/2 -translate-y-1/2">
                <div className="fx-can" style={{ transform: `rotate(${POSE[i]}deg)` }}>
                  <Image
                    src={p.image}
                    alt={`Albina ${f.name[locale]} ${p.volume}`}
                    width={p.width}
                    height={p.height}
                    sizes="26svh"
                    loading="lazy"
                    className="product-shadow h-[58svh] w-auto xl:h-[66svh]"
                  />
                </div>
              </div>

              {/* lower band of the name in front, where the can grazes the last letters */}
              <p aria-hidden className="fx-word display pointer-events-none absolute left-[var(--gutter)] top-[44%] -translate-y-1/2" style={{ fontSize: size, lineHeight: lines.length > 1 ? 0.98 : undefined, clipPath: "inset(68% 0 0 0)" }}>
                {wordLines}
              </p>

              {/* copy, left */}
              <div className="fx-copy absolute bottom-[112px] left-[var(--gutter)] max-w-[24rem]">
                <p className="text-lg font-semibold">{p.packDescriptor}</p>
                <Link
                  href={{ pathname: "/products/[slug]", params: { slug: p.slug } }}
                  className="mt-3 inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wide link-underline"
                >
                  {t("details")}
                </Link>
              </div>

              {/* specs, right */}
              <dl className="fx-copy absolute bottom-[112px] right-[var(--gutter)] w-[13rem] text-sm xl:w-[16rem]">
                <div className="flex justify-between border-t border-current/30 py-2">
                  <dt className="opacity-75">{t("volume")}</dt>
                  <dd className="font-semibold">{p.volume}</dd>
                </div>
                {fruit && (
                  <div className="flex justify-between border-t border-current/30 py-2">
                    <dt className="opacity-75">{t("fruitContent")}</dt>
                    <dd className="font-semibold">{fruit}</dd>
                  </div>
                )}
                <div className="flex justify-between border-y border-current/30 py-2">
                  <dt className="opacity-75">{t("shelfLife")}</dt>
                  <dd className="font-semibold">{t("months")}</dd>
                </div>
              </dl>
            </article>
          );
        })}

        {/* Index + skip: only while the sequence is pinned */}
        {enhanced && (
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-6 px-[var(--gutter)] pb-7" style={{ color: ink }}>
            <nav aria-label={t("indicator")}>
              <ol className="flex flex-wrap gap-2">
                {items.map((p, i) => {
                  const on = i === active;
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={on ? "step" : undefined}
                        className={`flex min-h-11 items-center gap-2 rounded-full border-2 border-current px-4 font-display text-base font-bold uppercase tracking-wide transition-[background-color,color] duration-300 ${
                          on ? "bg-current" : "hover:bg-current/10"
                        }`}
                      >
                        <span aria-hidden className={`h-2.5 rounded-full transition-[width] duration-300 ${on ? "w-6" : "w-2.5"}`} style={{ background: on ? flavours[p.flavour].color : "currentColor" }} />
                        <span style={on ? { color: flavours[items[active].flavour].color } : undefined}>{flavours[p.flavour].name[locale]}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
            <button type="button" onClick={skip} className="link-underline shrink-0 pb-2 text-sm font-semibold">
              {t("skip")} ↓
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────────────────────── Mobile: swipe slider */

function MobileSlider() {
  const t = useTranslations("flavours");
  const locale = useLocale() as Loc;
  const items = useItems();
  const n = items.length;
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const slide = el.children[0] as HTMLElement | undefined;
        if (!slide) return;
        const step = slide.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
        setActive(Math.min(n - 1, Math.max(0, Math.round(el.scrollLeft / step))));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [n]);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft - (el.offsetWidth - slide.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const f = flavours[items[active].flavour];

  return (
    <div className="lg:hidden">
      <div className="flex items-end justify-between gap-4 px-[var(--gutter)] pb-4 pt-14">
        <p aria-hidden className="display text-4xl">{t("title")}</p>
      </div>
      <ul
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-[7vw] pb-2"
        aria-roledescription="carousel"
        aria-label={t("title")}
      >
        {items.map((p, i) => {
          const fl = flavours[p.flavour];
          const name = fl.name[locale].toUpperCase();
          const lines = displayLines(name, 9);
          const on = i === active;
          return (
            <li
              key={p.slug}
              className="relative flex h-[min(66svh,580px)] min-h-[460px] w-[86vw] shrink-0 snap-center flex-col overflow-hidden px-5 pb-5 pt-6"
              style={{ background: fl.color, color: fl.ink }}
              aria-roledescription="slide"
              aria-label={t("position", { current: i + 1, total: n })}
            >
              <h3 className="display relative z-10 text-[min(15vw,4.6rem)]" style={{ lineHeight: lines.length > 1 ? 0.98 : 0.86 }}>
                <span className="sr-only">{fl.name[locale]}</span>
                <span aria-hidden>
                  {lines.map((l) => (
                    <span key={l} className="block whitespace-nowrap">
                      {l}
                    </span>
                  ))}
                </span>
              </h3>
              <div className="relative flex min-h-0 flex-1 items-center justify-center py-3">
                <div className="pointer-events-none absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2" style={{ color: fl.deep }} aria-hidden>
                  <Blob variant={BLOB[i]} className="w-full" />
                </div>
                <div className="pointer-events-none absolute right-[-6%] top-[2%] w-[30%]" aria-hidden>
                  <FlavourArt flavour={p.flavour} piece={0} className="w-full" />
                </div>
                <Image
                  src={p.image}
                  alt={`Albina ${fl.name[locale]} ${p.volume}`}
                  width={p.width}
                  height={p.height}
                  sizes="40vw"
                  loading="lazy"
                  className="product-shadow relative h-full max-h-[36svh] md:max-h-[46svh] w-auto transition-transform duration-700 ease-[var(--ease-out-soft)] motion-reduce:transition-none"
                  style={{ transform: on ? `rotate(${POSE[i]}deg)` : `rotate(${POSE[i] + 8}deg) scale(0.9)` }}
                />
              </div>
              <div className="relative z-10 flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{p.packDescriptor}</p>
                  <p className="text-sm opacity-80">
                    {p.volume}
                    {fruitShort(p) ? `, ${t("fruitContent").toLowerCase()} ${fruitShort(p)}` : ""}
                  </p>
                </div>
                <Link
                  href={{ pathname: "/products/[slug]", params: { slug: p.slug } }}
                  className="shrink-0 rounded-full border-2 border-current px-4 py-2 font-display text-sm font-bold uppercase tracking-wide"
                  tabIndex={on ? 0 : -1}
                >
                  {t("details")}
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      {/* controls */}
      <div className="flex items-center justify-between gap-3 px-[var(--gutter)] pb-10 pt-4">
        <button type="button" onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} aria-label={t("prev")} className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink text-xl disabled:opacity-30">
          ←
        </button>
        <div className="flex flex-col items-center gap-2">
          <p className="font-display text-lg font-bold uppercase" aria-live="polite">
            {f.name[locale]} <span className="opacity-60">{t("position", { current: active + 1, total: n })}</span>
          </p>
          <div role="group" aria-label={t("indicator")} className="flex items-center gap-1">
            {items.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={flavours[p.flavour].name[locale]}
                aria-current={i === active ? "step" : undefined}
                className="grid h-8 min-w-8 place-items-center"
              >
                <span className={`block h-2.5 rounded-full border-2 border-ink transition-[width] duration-300 ${i === active ? "w-7 bg-ink" : "w-2.5"}`} style={i === active ? undefined : { background: flavours[p.flavour].color }} />
              </button>
            ))}
          </div>
        </div>
        <button type="button" onClick={() => goTo(Math.min(n - 1, active + 1))} disabled={active === n - 1} aria-label={t("next")} className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink text-xl disabled:opacity-30">
          →
        </button>
      </div>
    </div>
  );
}

/** The homepage's main animated moment: six flavours in the 330 ml can. */
export default function FlavourExperience() {
  const t = useTranslations("flavours");
  return (
    <section id="flavours" data-nav="dark" className="relative bg-paper" aria-labelledby="fx-title">
      <h2 id="fx-title" className="sr-only">
        {t("title")}
      </h2>
      <DesktopSequence />
      <MobileSlider />
    </section>
  );
}
