"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Route transition: a single flavour band lifts off the new page in ≈0.4 s.
 * It never runs on the first load, and it is display:none in the HTML, so a
 * missing script cannot leave content covered.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      let navigated = false;
      try {
        navigated = sessionStorage.getItem("albina-nav") === "1";
        sessionStorage.setItem("albina-nav", "1");
      } catch {}
      if (!navigated || prefersReducedMotion() || document.documentElement.classList.contains("show-intro")) return;
      gsap.fromTo(
        el,
        { display: "block", yPercent: 0 },
        { yPercent: -100, duration: 0.42, ease: "power3.inOut", onComplete: () => void gsap.set(el, { display: "none" }) },
      );
    },
    { scope: ref },
  );
  return (
    <>
      <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[80] bg-orange" style={{ display: "none" }} />
      {children}
    </>
  );
}
