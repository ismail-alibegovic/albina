"use client";
import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { contact, getProduct } from "@/data/products";

const PACKS = ["red-grape-1l", "orange-330ml", "junior-pineapple-200ml", "pear-330ml", "apple-100-1l"];

/** Compact business invitation on dark green; the full detail lives on /partneri. */
export default function BusinessCta() {
  const t = useTranslations("business");
  const ref = useRef<HTMLElement>(null);
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(t("enquirySubject"))}`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".bz-pack", { y: 30, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="business" data-nav="light" className="bg-ink px-[var(--gutter)] py-[clamp(72px,9vw,128px)] text-cream" aria-labelledby="business-title">
      <div className="grid items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-7 lg:col-span-6">
          <h2 id="business-title" className="display text-[clamp(2.8rem,6vw,5.75rem)]">
            {t("title")}
          </h2>
          <p className="prose-albina mt-6 text-lg opacity-90">{t("text")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={mail} className="btn" style={{ "--btn-bg": "var(--color-cream)", "--btn-fg": "var(--color-ink)", "--btn-dot": "var(--color-orange)" } as React.CSSProperties}>
              {t("cta")}
              <span className="btn-dot" />
            </a>
            <Link href="/partners" className="link-underline font-semibold">
              {t("more")}
            </Link>
          </div>
        </div>
        <div className="flex items-end justify-center gap-[2%] md:col-span-5 lg:col-span-5 lg:col-start-8" aria-hidden>
          {PACKS.map((s) => {
            const p = getProduct(s)!;
            const h = p.family === "carton" ? 100 : p.family === "can" ? 87 : 67;
            return (
              <div key={s} className="bz-pack flex h-[clamp(170px,22vw,300px)] items-end">
                <Image src={p.image} alt="" width={p.width} height={p.height} loading="lazy" sizes="9vw" className="w-auto" style={{ height: `${h}%`, filter: "drop-shadow(0 18px 18px rgb(0 0 0 / 0.3))" }} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
