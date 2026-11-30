"use client";
import { useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { contact, products } from "@/data/products";
import Logo from "@/components/ui/Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";

const PARADE = ["orange-330ml", "peach-1l", "junior-pineapple-200ml", "red-grape-330ml", "apple-100-1l", "mango-330ml", "junior-peach-200ml", "bitter-soda-330ml", "pineapple-1l", "pear-330ml"];

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const locale = useLocale() as "en" | "bs";
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".ft-parade > *", {
        yPercent: 70,
        rotate: (i) => (i % 2 ? 8 : -8),
        stagger: 0.04,
        ease: "power2.out",
        scrollTrigger: { trigger: ".ft-parade", start: "top bottom", end: "bottom bottom", scrub: 0.8 },
      });
      gsap.from(".ft-big", {
        yPercent: 40,
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 30%", scrub: 0.8 },
      });
    },
    { scope: ref },
  );

  const parade = PARADE.map((s) => products.find((p) => p.slug === s)!).filter(Boolean);

  return (
    <footer ref={ref} data-nav="light" className="relative overflow-hidden bg-ink text-cream">
      <div className="px-[var(--gutter)] pt-[clamp(80px,14vw,180px)]">
        <p className="ft-big display text-[clamp(3.6rem,13.5vw,15rem)] text-cream">{t("big")}</p>
        <p className="mt-6 max-w-md text-lg opacity-80">{t("sub")}</p>
      </div>

      <div className="grid gap-12 px-[var(--gutter)] pb-10 pt-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-12 w-auto" ink="var(--color-cream)" />
          <address className="mt-6 not-italic leading-relaxed opacity-85">
            {contact.company}
            <br />
            {contact.street}
            <br />
            {contact.city}, {contact.country[locale]}
          </address>
        </div>
        <div>
          <h2 className="eyebrow mb-4 text-pineapple">{t("contact")}</h2>
          <ul className="space-y-2">
            <li>
              <a className="link-underline" href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <a className="link-underline" href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a className="link-underline" href={contact.groupWebHref} rel="noopener" target="_blank">{contact.groupWeb}</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4 text-pineapple">{t("explore")}</h2>
          <ul className="space-y-2">
            <li><Link className="link-underline" href="/products">{tn("products")}</Link></li>
            <li><Link className="link-underline" href="/about">{tn("about")}</Link></li>
            <li><Link className="link-underline" href="/partners">{tn("partners")}</Link></li>
            <li><Link className="link-underline" href="/contact">{tn("contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4 text-pineapple">{t("follow")}</h2>
          <ul className="space-y-2">
            <li><a className="link-underline" href={contact.instagram} target="_blank" rel="noopener">Instagram</a></li>
            <li><a className="link-underline" href={contact.facebook} target="_blank" rel="noopener">Facebook</a></li>
          </ul>
          <LanguageSwitcher className="mt-8 text-xl" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 px-[var(--gutter)] py-6 text-sm opacity-70">
        <span>{t("rights")}</span>
        <span>{t("concept")}</span>
        <button type="button" className="link-underline" onClick={() => scrollToTarget(0)}>{t("top")}</button>
      </div>

      <div className="ft-parade flex items-end justify-center gap-[1.5vw] px-4" aria-hidden>
        {parade.map((p, i) => (
          <div key={p.slug} className="relative shrink-0 translate-y-[28%]" style={{ width: p.family === "junior" ? "7vw" : p.family === "carton" ? "7vw" : "6.4vw", minWidth: 44 }}>
            <Image src={p.image} alt="" width={p.width} height={p.height} sizes="8vw" className="h-auto w-full" loading="lazy" style={{ transform: `rotate(${i % 2 ? 3 : -3}deg)` }} />
          </div>
        ))}
      </div>
    </footer>
  );
}
