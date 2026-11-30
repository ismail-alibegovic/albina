"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Logo from "@/components/ui/Logo";

/**
 * Short branded opening (≈1 s) on the first homepage visit of a session.
 * The inline <head> script adds `.show-intro` before paint and also removes it
 * after 1.8 s no matter what, so a failed or slow bundle can never keep the
 * page covered. Reduced-motion users and return visits never see it.
 */
export const introScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(/^\\/(bs|en)\\/?$/.test(location.pathname)&&!sessionStorage.getItem('albina-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('show-intro');sessionStorage.setItem('albina-intro','1');setTimeout(function(){if(d.classList.contains('show-intro')){d.classList.remove('show-intro');window.dispatchEvent(new Event('albina:intro-done'));}},1800);}}catch(e){}})();`;

export default function Intro({ label }: { label: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains("show-intro")) return;
    const done = () => {
      if (!html.classList.contains("show-intro")) return;
      html.classList.remove("show-intro");
      window.dispatchEvent(new Event("albina:intro-done"));
    };
    const tl = gsap.timeline({ onComplete: done });
    tl.fromTo(el.querySelector(".intro-logo"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "expo.inOut" }, 0.05)
      .to(el, { yPercent: -100, duration: 0.5, ease: "expo.inOut" }, 0.75);
    return () => {
      tl.kill();
      done();
    };
  }, []);

  return (
    <div ref={root} className="intro fixed inset-0 z-[90] place-items-center bg-ink" role="status" aria-label={label}>
      <Logo className="intro-logo w-[min(52vw,380px)]" ink="var(--color-cream)" />
    </div>
  );
}
