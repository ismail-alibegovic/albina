"use client";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { contact } from "@/data/products";
import Logo from "@/components/ui/Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { OrangeSlice, PineappleRing, GrapeCluster } from "@/components/illustrations/Fruit";

type Item = { href: "/products" | "/about" | "/partners" | "/contact"; label: string };

const STRIPES = ["#FB7A15", "#FA6448", "#FDBE03", "#5E1F68", "#C9D44A", "#FB9C12", "#C0102F"];

export default function MobileMenu({ open, onClose, items }: { open: boolean; onClose: () => void; items: Item[] }) {
  const t = useTranslations("nav");
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const lenis = getLenis();
    const reduce = prefersReducedMotion();
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      el.style.visibility = "visible";
      const tl = gsap.timeline();
      tl.fromTo(el, { clipPath: "circle(0% at 92% 4%)" }, { clipPath: "circle(150% at 92% 4%)", duration: reduce ? 0 : 0.9, ease: "expo.inOut" })
        .fromTo(el.querySelectorAll(".mm-item"), { yPercent: 110, rotate: 5 }, { yPercent: 0, rotate: 0, duration: reduce ? 0 : 0.9, stagger: 0.06, ease: "expo.out" }, "-=0.45")
        .fromTo(el.querySelectorAll(".mm-fruit"), { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: reduce ? 0 : 1, stagger: 0.08, ease: "back.out(1.6)" }, "-=0.8");
      closeBtn.current?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
      gsap.to(el, {
        clipPath: "circle(0% at 92% 4%)",
        duration: reduce ? 0 : 0.6,
        ease: "expo.inOut",
        onComplete: () => {
          el.style.visibility = "hidden";
        },
      });
    }
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={t("menu")}
      aria-hidden={!open}
      className="fixed inset-0 z-[60] flex flex-col overflow-hidden overscroll-contain bg-ink text-cream"
      style={{ visibility: "hidden", clipPath: "circle(0% at 92% 4%)" }}
    >
      <div className="flex items-center justify-between px-[var(--gutter)] pt-[calc(16px+var(--safe-top))]">
        <Logo className="h-8 w-auto" ink="var(--color-cream)" />
        <button ref={closeBtn} type="button" onClick={onClose} className="flex h-11 items-center rounded-full bg-cream px-5 font-display text-base font-bold uppercase leading-none tracking-wider text-ink active:scale-95" tabIndex={open ? 0 : -1}>
          {t("close")}
        </button>
      </div>
      <nav aria-label="Mobile" className="relative z-10 mt-[8vh] flex flex-col px-[var(--gutter)]">
        {items.map((it) => (
          <span key={it.href} className="block overflow-hidden">
            <Link href={it.href} onClick={onClose} tabIndex={open ? 0 : -1} className="mm-item display block text-[clamp(3.2rem,15vw,7rem)] leading-[0.95] hover:text-pineapple">
              {it.label}
            </Link>
          </span>
        ))}
      </nav>
      <div className="relative z-10 mt-auto flex flex-wrap items-end justify-between gap-6 px-[var(--gutter)] pb-8">
        <div className="text-sm leading-relaxed opacity-80">
          <a href={contact.phoneHref} className="block" tabIndex={open ? 0 : -1}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`} className="block" tabIndex={open ? 0 : -1}>{contact.email}</a>
        </div>
        <LanguageSwitcher className="text-xl" />
      </div>
      <div aria-hidden className="flex h-[calc(12px+var(--safe-bottom))] w-full">
        {STRIPES.map((c) => (
          <span key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>
      <OrangeSlice className="mm-fruit pointer-events-none absolute -right-16 top-[22%] w-56 opacity-95" />
      <PineappleRing className="mm-fruit pointer-events-none absolute -right-6 bottom-[18%] w-28" />
      <GrapeCluster className="mm-fruit pointer-events-none absolute right-[30%] top-[64%] hidden w-20 sm:block" />
    </div>
  );
}
