"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { setLenis, getLenis } from "@/lib/lenis";

const keyFor = () => `albina-scroll:${location.pathname}${location.search}`;

/**
 * Lenis smooth scrolling on the GSAP ticker, plus scroll restoration that
 * matches browser expectations: new pages start at the top, Back/Forward
 * returns to where the visitor was.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  const popped = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const onPop = () => {
      popped.current = true;
    };
    // Save on every frame that scrolled. Key and position are captured at the
    // moment of the event, so a click right after scrolling never loses them
    // and a write can never land under the next page's URL.
    let pending: [string, number] | null = null;
    let raf = 0;
    const save = () => {
      pending = [keyFor(), Math.round(window.scrollY)];
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!pending) return;
        try {
          sessionStorage.setItem(pending[0], String(pending[1]));
        } catch {}
        pending = null;
      });
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("scroll", save, { passive: true });

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    if (!prefersReducedMotion()) {
      lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, touchMultiplier: 1.1 });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", save);
      cancelAnimationFrame(raf);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    // Any scroll lock left by a menu or overlay must not survive navigation.
    document.documentElement.style.overflow = "";
    lenis?.start();

    let target = 0;
    if (popped.current) {
      try {
        target = Number(sessionStorage.getItem(keyFor()) ?? 0) || 0;
      } catch {}
    } else if (window.location.hash) {
      return;
    }
    popped.current = false;

    const jump = () => {
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo(0, target);
    };
    jump();
    // Re-measure once the new page has laid out, then settle on the target again
    // (pinned sections add height only after ScrollTrigger refreshes).
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      jump();
    }, 140);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
