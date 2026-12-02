"use client";
import type Lenis from "lenis";

let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Scroll to an element or y position, through Lenis when it is running. */
export function scrollToTarget(target: HTMLElement | number, offset = 0) {
  // Always resolve an absolute position from the live layout, so a stale
  // internal Lenis position (after a native jump) cannot skew the target.
  const y = typeof target === "number" ? target + offset : target.getBoundingClientRect().top + window.scrollY + offset;
  if (instance) {
    instance.scrollTo(y, { duration: 1.2 });
    return;
  }
  window.scrollTo({ top: y, behavior: "smooth" });
}
