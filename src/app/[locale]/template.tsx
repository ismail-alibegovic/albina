"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Route transition: every navigation remounts this template, and a band of
 * flavour colours sweeps up and away, revealing the new page underneath.
 */
const BANDS = ["#FB7A15", "#FDBE03", "#5E1F68"];

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion() || document.documentElement.classList.contains("show-intro") || !sessionStorage.getItem("albina-nav")) {
        try {
          sessionStorage.setItem("albina-nav", "1");
        } catch {}
        return;
      }
      gsap.set(el, { display: "flex" });
      gsap.fromTo(
        el.children,
        { yPercent: 0 },
        { yPercent: -100, duration: 0.9, ease: "expo.inOut", stagger: 0.07, onComplete: () => void gsap.set(el, { display: "none" }) },
      );
    },
    { scope: ref },
  );
  return (
    <>
      <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[80]" style={{ display: "none" }}>
        {BANDS.map((c) => (
          <span key={c} className="h-full flex-1" style={{ background: c }} />
        ))}
      </div>
      {children}
    </>
  );
}
