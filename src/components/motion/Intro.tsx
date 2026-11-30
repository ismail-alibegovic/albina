"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Logo from "@/components/ui/Logo";

/**
 * Short branded opening (≈1.8 s). Shown only on the first homepage visit of a
 * session: an inline script in <head> adds `.show-intro` to <html> before paint,
 * so returning visitors and reduced-motion users never see it.
 */
export const introScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var p=location.pathname;if(/^\\/(bs|en)\\/?$/.test(p)&&!sessionStorage.getItem('albina-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('show-intro');}}catch(e){}})();`;

export default function Intro({ label }: { label: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("show-intro") || !root.current) return;
    const el = root.current;
    const q = (s: string) => el.querySelector(s);
    const done = () => {
      html.classList.remove("show-intro");
      try {
        sessionStorage.setItem("albina-intro", "1");
      } catch {}
      window.dispatchEvent(new Event("albina:intro-done"));
    };
    const tl = gsap.timeline({ onComplete: done });
    tl.set(el, { autoAlpha: 1 })
      .fromTo(q(".intro-logo"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "expo.inOut" }, 0.15)
      .fromTo(q(".intro-logo"), { scale: 0.92 }, { scale: 1, duration: 1.2, ease: "expo.out" }, 0.15)
      .fromTo(q(".intro-dot"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, 0.75)
      .to(q(".intro-dot"), { scale: 60, duration: 0.85, ease: "expo.in" }, 1.05)
      .to(q(".intro-logo"), { autoAlpha: 0, duration: 0.25 }, 1.45)
      .to(el, { autoAlpha: 0, duration: 0.35, ease: "power1.out" }, 1.75);
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={root} className="intro fixed inset-0 z-[90] place-items-center overflow-hidden bg-ink" role="status" aria-label={label}>
      <div className="relative flex flex-col items-center">
        <Logo className="intro-logo w-[min(56vw,420px)]" ink="var(--color-cream)" />
        <span className="intro-dot absolute -bottom-14 h-6 w-6 rounded-full bg-orange" aria-hidden />
      </div>
    </div>
  );
}
