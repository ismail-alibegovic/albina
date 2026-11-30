"use client";
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  /** Start on mount instead of on scroll. */
  immediate?: boolean;
  delay?: number;
  stagger?: number;
};

/**
 * Masked line reveal. Lines are rendered as real text (fully visible without
 * JS); GSAP only pushes each line down inside its mask and lifts it back up.
 */
export default function TextReveal({ as: Tag = "h2", lines, className, lineClassName, immediate, delay = 0, stagger = 0.09 }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!ref.current) return;
      if (prefersReducedMotion()) {
        ref.current.classList.remove("reveal-pending");
        return;
      }
      const inner = ref.current.querySelectorAll<HTMLElement>(".split-inner");
      gsap.fromTo(inner, { y: 0, yPercent: 110, rotate: 4 }, {
        yPercent: 0,
        rotate: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: "top 85%", once: true },
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={`${immediate ? "reveal-pending " : ""}${className ?? ""}`}>
      {lines.map((l, i) => (
        <span key={i} className={`split-line ${lineClassName ?? ""}`}>
          <span className="split-inner">{l}</span>
        </span>
      ))}
    </Tag>
  );
}
