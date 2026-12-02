"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Logo from "@/components/ui/Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

const NAV = [
  { href: "/products", key: "products" },
  { href: "/about", key: "about" },
  { href: "/partners", key: "partners" },
  { href: "/contact", key: "contact" },
] as const;

/**
 * Minimal fixed navigation. Its ink colour follows whatever section is
 * underneath it: every section declares `data-nav="dark" | "light"`
 * (dark = dark-green ink, light = cream ink).
 */
export default function Header() {
  const t = useTranslations("nav");
  const [ink, setInk] = useState<"dark" | "light">("dark");
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const raf = useRef(0);
  const lastY = useRef(0);

  useEffect(() => {
    const probe = () => {
      raf.current = 0;
      const els = document.elementsFromPoint(window.innerWidth / 2, 36);
      const host = els.map((e) => e.closest<HTMLElement>("[data-nav]")).find(Boolean);
      setInk(host?.dataset.nav === "light" ? "light" : "dark");
      const y = window.scrollY;
      setCompact(y > 40);
      // Step out of the way while reading downwards; come back on any upward scroll.
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 240);
        lastY.current = y;
      }
    };
    const onScroll = () => {
      if (!raf.current) raf.current = requestAnimationFrame(probe);
    };
    probe();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Sections such as the flavour sequence change their data-nav while pinned.
    const mo = new MutationObserver(onScroll);
    mo.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["data-nav"] });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mo.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const color = ink === "light" ? "var(--color-cream)" : "var(--color-ink)";
  const inverse = ink === "light" ? "var(--color-ink)" : "var(--color-cream)";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-cream"
      >
        {t("skip")}
      </a>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-[color,padding,transform] duration-500 ease-[var(--ease-out-soft)]"
        style={{ color, paddingTop: `calc(${compact ? 10 : 16}px + var(--safe-top))`, paddingBottom: compact ? 10 : 16, transform: hidden && !open ? "translateY(-110%)" : "none" }}
        onFocusCapture={() => setHidden(false)}
      >
        {/* Tinted backdrop so the bar stays legible over any section once scrolled (mobile/tablet only). */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 border-b backdrop-blur-md transition-opacity duration-500 lg:hidden"
          style={{
            opacity: compact ? 1 : 0,
            background: `color-mix(in srgb, ${inverse} 88%, transparent)`,
            borderColor: `color-mix(in srgb, ${color} 12%, transparent)`,
          }}
        />
        <div className="flex items-center justify-between gap-6 px-[var(--gutter)]">
          <Link href="/" className="block shrink-0" aria-label="Albina — home">
            <Logo className="h-8 w-auto md:h-10" ink={color} title="Albina" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <Link key={n.key} href={n.href} className="link-underline pb-0.5 text-[0.95rem] font-semibold">
                {t(n.key)}
              </Link>
            ))}
            <LanguageSwitcher />
          </nav>
          <button
            type="button"
            className="flex h-11 items-center gap-3 rounded-full py-0 pl-5 pr-4 font-display text-base font-bold uppercase leading-none tracking-wider transition-colors duration-500 active:scale-95 lg:hidden"
            style={{ background: color, color: inverse }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            {t("menu")}
            <span aria-hidden className="flex flex-col gap-[4px]">
              <span className="block h-[2.5px] w-5 rounded-full bg-current" />
              <span className="block h-[2.5px] w-5 rounded-full bg-current" />
            </span>
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} items={NAV.map((n) => ({ href: n.href, label: t(n.key) }))} />
    </>
  );
}
