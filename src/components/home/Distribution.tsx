"use client";
import { useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { contact, getProduct } from "@/data/products";
import TextReveal from "@/components/motion/TextReveal";

/** Back row cartons, middle row cans, front row Junior — a shelf-ready grouping. */
const ROWS = [
  ["red-grape-1l", "orange-1l", "apple-100-1l", "pineapple-1l", "sour-cherry-apple-1l"],
  ["pear-330ml", "peach-330ml", "orange-330ml", "mango-330ml", "bitter-soda-330ml", "pineapple-330ml"],
  ["junior-peach-200ml", "junior-orange-200ml", "junior-pineapple-200ml", "junior-red-grape-200ml"],
];

/** Scene 09 — business partners and distribution, using official albina.ba content. */
export default function Distribution({ showTitle = true }: { showTitle?: boolean }) {
  const t = useTranslations("business");
  const locale = useLocale() as "en" | "bs";
  const ref = useRef<HTMLElement>(null);
  const cans = t.raw("cans") as string[];
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(t("enquirySubject"))}`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".ds-row").forEach((row, r) => {
          gsap.from(row.children, {
            yPercent: 60 + r * 20,
            autoAlpha: 0,
            duration: 1.1,
            stagger: 0.06,
            ease: "expo.out",
            scrollTrigger: { trigger: ".ds-group", start: `top ${80 - r * 6}%`, once: true },
          });
        });
        gsap.fromTo(".ds-sun", { yPercent: 30 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".ds-group", start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="business" data-nav="dark" className="relative overflow-hidden bg-cream text-ink">
      <div className="grid gap-12 px-[var(--gutter)] pb-10 pt-[clamp(96px,12vw,180px)] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-orange-deep">{t("kicker")}</p>
          {showTitle && <TextReveal as="h2" className="display mt-4 text-[clamp(3.4rem,8vw,8.5rem)]" lines={[t("title")]} />}
          <p className="prose-albina mt-8">{t("promise")}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="display text-3xl">{t("samplesTitle")}</h3>
              <p className="mt-3 leading-relaxed">{t("samples")}</p>
            </div>
            <div>
              <h3 className="display text-3xl">{t("supportTitle")}</h3>
              <p className="mt-3 leading-relaxed">{t("support")}</p>
            </div>
          </div>
          <a href={mail} className="btn mt-10">
            {t("cta")}
            <span className="btn-dot" />
          </a>
          <p className="mt-5 text-sm opacity-80">
            {contact.company}, {contact.street}, {contact.city}, {contact.country[locale]} —{" "}
            <a className="link-underline font-semibold" href={contact.phoneHref}>{contact.phone}</a>
          </p>
        </div>

        <div className="ds-group relative flex min-h-[380px] flex-col items-center justify-end overflow-hidden pb-6 md:min-h-[520px] lg:col-span-6" aria-hidden>
          <div className="ds-sun absolute bottom-[-34%] left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full bg-orange" />
          {ROWS.map((row, r) => (
            <div key={r} className="ds-row relative flex items-end justify-center" style={{ marginTop: r === 0 ? 0 : "-12%", zIndex: r + 1 }}>
              {row.map((s) => {
                const p = getProduct(s)!;
                const w = r === 0 ? "17%" : r === 1 ? "14.5%" : "19%";
                return (
                  <div key={s} className="-mx-[0.6%]" style={{ width: w, flex: `0 0 ${w}` }}>
                    <Image src={p.image} alt="" width={p.width} height={p.height} sizes="10vw" loading="lazy" className="product-shadow h-auto w-full" />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="px-[var(--gutter)] pb-[clamp(80px,10vw,140px)] pt-14">
        <h3 className="display text-4xl md:text-5xl">{t("cansTitle")}</h3>
        <ul className="mt-8 grid gap-x-10 gap-y-6 border-t border-ink/20 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {cans.map((c, i) => (
            <li key={i} className="flex gap-4 leading-relaxed">
              <span aria-hidden className="mt-2 h-3 w-3 shrink-0 rounded-full" style={{ background: ["#FB7A15", "#FA6448", "#FDBE03", "#5E1F68", "#C9D44A", "#C0102F"][i] }} />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
