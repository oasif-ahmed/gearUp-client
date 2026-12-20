"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface AnimatedModalProps {
  onClose: () => void;
  children: React.ReactNode;
  overlayClassName?: string;
  panelClassName?: string;
}

export default function AnimatedModal({
  onClose,
  children,
  overlayClassName = "",
  panelClassName = "",
}: AnimatedModalProps) {
  const reduce = useReducedMotion();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <motion.div
      role="presentation"
      className={`fixed inset-0 flex items-center justify-center bg-transparent backdrop-blur-sm p-4 ${overlayClassName}`}
      initial={reduce ? { opacity: 0 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        className={`flex w-full justify-center ${panelClassName}`}
        initial={
          reduce
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.94, y: 26, filter: "blur(8px)" }
        }
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        exit={
          reduce
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.97, y: 14, filter: "blur(4px)" }
        }
        transition={{
          type: "spring",
          stiffness: 320,
          damping: 30,
          mass: 0.8,
          opacity: { duration: reduce ? 0 : 0.2 },
          filter: { duration: reduce ? 0 : 0.2 },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
