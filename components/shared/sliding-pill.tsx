"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SlidingPillProps {
  containerRef: React.RefObject<HTMLElement | null>;
  activeKey: string;
  className?: string;
}

export default function SlidingPill({
  containerRef,
  activeKey,
  className = "rounded-full bg-primary",
}: SlidingPillProps) {
  const reduceMotion = useReducedMotion();
  const [style, setStyle] = useState<{ left: number; width: number } | null>(
    null,
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>('[data-active="true"]');
    if (activeEl) {
      setStyle({ left: activeEl.offsetLeft, width: activeEl.offsetWidth });
    } else {
      setStyle(null);
    }
  }, [containerRef, activeKey]);

  if (!style) return null;

  return (
    <motion.span
      data-modal-animate
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-1 left-0 ${className}`}
      initial={false}
      animate={{ x: style.left, width: style.width }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 320,
              damping: 28,
              mass: 0.9,
            }
      }
    />
  );
}
