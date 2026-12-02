"use client";

import {
  motion,
  type SpringOptions,
  useMotionValue,
  useSpring,
} from "motion/react";
import { type ComponentProps, useEffect, useState } from "react";

/**
 * The animated dot of <CustomCursor>. This is the only file that imports
 * `motion`; custom-cursor.tsx loads it on demand, and only on devices with a
 * mouse-like pointer, so phones and tablets never download the library.
 */

type MotionDivAnimate = NonNullable<
  ComponentProps<typeof motion.div>["animate"]
>;

const CURSOR_EASE = [0.625, 0.05, 0, 1] as const;

function hexToRgba(hex: string, alpha: number) {
  const normalized = hex.replace("#", "");

  if (normalized.length !== 6) {
    return `rgba(255, 76, 36, ${alpha})`;
  }

  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function resolveCursorAppearance(
  isHovering: boolean,
  color: string,
  visible: boolean
): MotionDivAnimate {
  if (!isHovering) {
    return {
      width: 16,
      height: 16,
      borderRadius: 9999,
      backgroundColor: color,
      borderColor: color,
      borderWidth: 1,
      opacity: visible ? 1 : 0,
    };
  }

  return {
    width: 48,
    height: 48,
    borderRadius: 9999,
    backgroundColor: hexToRgba(color, 0.3),
    borderColor: color,
    borderWidth: 1,
    opacity: visible ? 1 : 0,
  };
}

export interface CustomCursorFollowerProps {
  color: string;
  isHovering: boolean;
  springTransition: SpringOptions;
}

export default function CustomCursorFollower({
  color,
  isHovering,
  springTransition,
}: CustomCursorFollowerProps) {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, springTransition);
  const springY = useSpring(cursorY, springTransition);
  // Stay hidden until the first pointer move, so the dot never sits in a corner.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      if (!visible) {
        // jump straight to the pointer on first appearance
        springX.jump(event.clientX);
        springY.jump(event.clientY);
        setVisible(true);
      }
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [cursorX, cursorY, springX, springY, visible]);

  return (
    <motion.div
      animate={resolveCursorAppearance(isHovering, color, visible)}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] border"
      initial={false}
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      transition={{
        duration: 0.375,
        ease: CURSOR_EASE,
      }}
    />
  );
}
