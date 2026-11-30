"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { flavours, fruitShort, getProduct, sequenceSlugs, type Product } from "@/data/products";
import { Blob, FlavourArt } from "@/components/illustrations/Fruit";

/** Per-scene composition so consecutive flavours never sit the same way. */
const POSE = [
  { rot: -9, blob: 0 as const, blobRot: 0 },
  { rot: 8, blob: 1 as const, blobRot: 40 },
  { rot: -6, blob: 2 as const, blobRot: -20 },
  { rot: 10, blob: 0 as const, blobRot: 120 },
  { rot: -8, blob: 1 as const, blobRot: -70 },
  { rot: 7, blob: 2 as const, blobRot: 200 },
];

/** Illustration slots: [top-left, right, bottom-left] — position + depth. */
const ART = [
  "left-[4%] top-[14%] w-[22vw] max-w-[300px] min-w-[110px]",
  "right-[3%] top-[44%] w-[16vw] max-w-[230px] min-w-[80px]",
  "left-[22%] bottom-[6%] w-[10vw] max-w-[150px] min-w-[56px]",
];

export default function FlavourExperience() {
  const t = useTranslations("flavours");
  const locale = useLocale() as "en" | "bs";
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const items = sequenceSlugs.map((s) => getProduct(s)!) as Product[];
  const n = items.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px)",
        },
        (ctx) => {
          if (!ctx.conditions?.motion) return;
          const mobile = !!ctx.conditions.mobile;
          const sec = root.current!;
          const st = stage.current!;
          sec.classList.add("is-enhanced");
          const scenes = gsap.utils.toArray<HTMLElement>(".fx-scene", sec);
          // While pinned the scenes overlap; the section alone reports the nav ink.
          const sceneInk = scenes.map((s) => s.dataset.nav ?? "dark");
          scenes.forEach((s) => s.removeAttribute("data-nav"));

          // Initial state: only scene 0 visible.
          scenes.forEach((s, i) => {
            if (i === 0) return;
            gsap.set(s.querySelector(".fx-can"), { yPercent: 120, rotate: -30, scale: 0.9 });
            gsap.set(s.querySelectorAll(".fx-word"), { yPercent: 45, autoAlpha: 0 });
            gsap.set(s.querySelector(".fx-blob"), { scale: 0.3, rotate: "-=60", autoAlpha: 0 });
            gsap.set(s.querySelectorAll(".fx-art"), { scale: 0, rotate: -90, autoAlpha: 0 });
            gsap.set(s.querySelectorAll(".fx-copy"), { y: 40, autoAlpha: 0 });
          });
          gsap.set(st, { backgroundColor: flavours[items[0].flavour].color });

          const tl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 1 } });
          tl.addLabel("s0", 0);
          for (let i = 0; i < n - 1; i++) {
            const a = scenes[i];
            const b = scenes[i + 1];
            const at = i * 1.4 + 0.4; // a short hold on each flavour before it moves on
            const fb = flavours[items[i + 1].flavour];
            tl.to(st, { backgroundColor: fb.color, duration: 0.8, ease: "none" }, at + 0.2)
              // leave
              .to(a.querySelector(".fx-can"), { yPercent: -125, rotate: "+=28", scale: 0.92, duration: 1 }, at)
              .to(a.querySelectorAll(".fx-word"), { yPercent: -45, autoAlpha: 0, duration: 0.42, ease: "power2.in" }, at)
              .to(a.querySelector(".fx-blob"), { scale: 0.4, rotate: "+=80", autoAlpha: 0, duration: 0.8 }, at)
              .to(a.querySelectorAll(".fx-art"), { y: () => -window.innerHeight * 0.6, rotate: 120, autoAlpha: 0, duration: 0.9, stagger: 0.05 }, at)
              .to(a.querySelectorAll(".fx-copy"), { y: -30, autoAlpha: 0, duration: 0.5 }, at)
              // enter
              .to(b.querySelector(".fx-can"), { yPercent: 0, rotate: POSE[i + 1].rot, scale: 1, duration: 1.1, ease: "power3.out" }, at + 0.25)
              .to(b.querySelectorAll(".fx-word"), { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out" }, at + 0.5)
              .to(b.querySelector(".fx-blob"), { scale: 1, rotate: POSE[i + 1].blobRot, autoAlpha: 1, duration: 1, ease: "power3.out" }, at + 0.3)
              .to(b.querySelectorAll(".fx-art"), { scale: 1, rotate: 0, autoAlpha: 1, duration: 1, stagger: 0.07, ease: "back.out(1.3)" }, at + 0.4)
              .to(b.querySelectorAll(".fx-copy"), { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" }, at + 0.7)
              .addLabel(`s${i + 1}`, at + 1.4);
          }
          tl.to({}, { duration: 0.4 }); // hold the final flavour briefly before unpinning

          const total = tl.duration();
          const trig = ScrollTrigger.create({
            trigger: sec,
            start: "top top",
            end: () => `+=${window.innerHeight * (n - 1) * (mobile ? 0.75 : 0.9)}`,
            pin: st,
            scrub: 0.7,
            animation: tl,
            anticipatePin: 1,
            snap: {
              snapTo: "labelsDirectional",
              duration: { min: 0.25, max: 0.7 },
              delay: 0.08,
              ease: "power2.inOut",
            },
            onUpdate: (self) => {
              const time = self.progress * total;
              let idx = 0;
              for (let i = 0; i < n; i++) if (time >= tl.labels[`s${i}`] - 0.75) idx = i;
              setActive((prev) => (prev === idx ? prev : idx));
              const ink = flavours[items[idx].flavour].inkIsLight ? "light" : "dark";
              if (sec.dataset.nav !== ink) sec.dataset.nav = ink;
            },
          });
          triggerRef.current = trig;

          // Subtle idle float on the active can (separate element from the scrubbed one).
          gsap.to(".fx-float", { y: -12, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.3 });

          return () => {
            sec.classList.remove("is-enhanced");
            scenes.forEach((s, i) => (s.dataset.nav = sceneInk[i]));
            sec.dataset.nav = "dark";
            triggerRef.current = null;
          };
        },
      );
    },
    { scope: root },
  );

  const goTo = (i: number) => {
    const trig = triggerRef.current;
    if (!trig) {
      const scene = root.current?.querySelectorAll<HTMLElement>(".fx-scene")[i];
      if (scene) scrollToTarget(scene);
      return;
    }
    const tl = trig.animation as gsap.core.Timeline;
    const p = tl.labels[`s${i}`] / tl.duration();
    scrollToTarget(trig.start + (trig.end - trig.start) * p);
  };

  return (
    <section ref={root} id="flavours" className="fx relative" data-nav="dark" aria-labelledby="fx-title">
      <h2 id="fx-title" className="sr-only">
        {t("title")}
      </h2>
      <div ref={stage} className="fx-stage relative">
        {items.map((p, i) => {
          const f = flavours[p.flavour];
          const word = p.packName;
          const chars = word.replace(/\s/g, "").length + (word.includes(" ") ? 0.5 : 0);
          // Size each word so it spans the viewport regardless of its length.
          const size = `min(${(94 / (chars * 0.56)).toFixed(2)}vw, 44svh)`;
          return (
            <article
              key={p.slug}
              className="fx-scene overflow-hidden"
              style={{ background: f.color, color: f.ink }}
              data-nav={f.inkIsLight ? "light" : "dark"}
              aria-label={f.name[locale]}
            >
              {/* blob */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 w-[min(78vw,70svh)] -translate-x-1/2 -translate-y-1/2" aria-hidden>
                <div className="fx-blob" style={{ color: f.deep, transform: `rotate(${POSE[i].blobRot}deg)` }}>
                  <Blob variant={POSE[i].blob} className="w-full" />
                </div>
              </div>

              {/* word behind */}
              <p aria-hidden className="fx-word display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[58%] whitespace-nowrap text-center" style={{ fontSize: size }}>
                {word}
              </p>

              {/* illustrations */}
              {[0, 1, 2].map((k) => (
                <div key={k} className={`fx-art pointer-events-none absolute ${ART[k]} ${k === 2 ? "hidden md:block" : ""}`} aria-hidden>
                  <FlavourArt flavour={p.flavour} piece={k as 0 | 1 | 2} className="w-full" />
                </div>
              ))}

              {/* can */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="fx-can" style={{ transform: `rotate(${POSE[i].rot}deg)` }}>
                  <div className="fx-float">
                    <Image
                      src={p.image}
                      alt={`Albina ${f.name[locale]} ${p.volume}`}
                      width={p.width}
                      height={p.height}
                      sizes="(max-width: 768px) 40vw, 28svh"
                      loading={i < 2 ? "eager" : "lazy"}
                      className="product-shadow h-[56svh] w-auto md:h-[74svh]"
                    />
                  </div>
                </div>
              </div>

              {/* word in front: only the lower band, so the can sits inside the letters */}
              <p
                aria-hidden
                className="fx-word display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[58%] whitespace-nowrap text-center"
                style={{ fontSize: size, clipPath: "inset(64% 0 0 0)" }}
              >
                {word}
              </p>

              {/* copy */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-[var(--gutter)] pb-6 md:pb-10">
                <div className="fx-copy max-w-[17rem] md:max-w-xs">
                  <h3 className="display text-3xl md:text-4xl">{f.name[locale]}</h3>
                  <p className="mt-1 text-sm font-semibold opacity-80">{p.packDescriptor}</p>
                  <p className="mt-3 hidden text-[0.98rem] leading-snug md:block">{t(`lines.${p.flavour}`)}</p>
                </div>
                <div className="fx-copy w-[15rem] text-sm md:w-[17rem]">
                  <dl className="hidden md:block">
                    <div className="flex justify-between border-t border-current/30 py-2.5">
                      <dt className="opacity-70">{locale === "bs" ? "Aluminijska limenka" : "Aluminium can"}</dt>
                      <dd className="font-semibold">{p.volume}</dd>
                    </div>
                    {p.official.fruitContent && (
                      <div className="flex justify-between border-t border-current/30 py-2.5">
                        <dt className="opacity-70">{t("fruitContent")}</dt>
                        <dd className="font-semibold">{fruitShort(p)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between border-y border-current/30 py-2.5">
                      <dt className="opacity-70">{t("shelfLife")}</dt>
                      <dd className="font-semibold">{locale === "bs" ? "12 mjeseci" : "12 months"}</dd>
                    </div>
                  </dl>
                  <Link
                    href={{ pathname: "/products/[slug]", params: { slug: p.slug } }}
                    className="pointer-events-auto mt-4 inline-block font-display text-lg font-bold uppercase tracking-wide link-underline"
                  >
                    {t("viewProduct", { name: f.name[locale] })}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}

        {/* Flavour indicator — a real navigation control */}
        <nav
          aria-label={t("indicator")}
          className="fx-rail absolute left-1/2 top-[86px] z-20 hidden -translate-x-1/2 md:top-1/2 md:right-[var(--gutter)] md:left-auto md:-translate-y-1/2 md:translate-x-0 [.is-enhanced_&]:block"
        >
          <ol className="flex gap-3 md:flex-col md:gap-2">
            {items.map((p, i) => {
              const f = flavours[p.flavour];
              const on = i === active;
              return (
                <li key={p.slug}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={on ? "step" : undefined}
                    className="group flex items-center gap-2 md:flex-row-reverse"
                    style={{ color: flavours[items[active].flavour].ink }}
                  >
                    <span
                      className="block h-3 w-3 rounded-full border-2 border-current transition-transform duration-500"
                      style={{ background: on ? "currentColor" : f.color, transform: on ? "scale(1.35)" : "scale(1)" }}
                    />
                    <span className={`hidden font-display text-sm font-bold uppercase tracking-wider transition-opacity md:inline ${on ? "opacity-100" : "opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70"}`}>
                      {f.name[locale]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}
