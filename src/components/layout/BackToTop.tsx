"use client";
import { scrollToTarget } from "@/lib/lenis";

export default function BackToTop({ label }: { label: string }) {
  return (
    <button type="button" className="link-underline" onClick={() => scrollToTarget(0)}>
      {label} ↑
    </button>
  );
}
