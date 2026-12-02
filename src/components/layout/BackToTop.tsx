"use client";
import { scrollToTarget } from "@/lib/lenis";

export default function BackToTop({ label }: { label: string }) {
  return (
    <button type="button" className="mt-1 inline-flex h-11 w-fit items-center rounded-full border border-cream/30 px-5 font-semibold transition-colors hover:bg-cream hover:text-ink sm:mt-0 sm:h-auto sm:rounded-none sm:border-0 sm:px-0 sm:hover:bg-transparent sm:hover:text-inherit link-underline" onClick={() => scrollToTarget(0)}>
      {label} ↑
    </button>
  );
}
