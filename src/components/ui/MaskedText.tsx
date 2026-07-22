"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface MaskedTextProps {
  children: React.ReactNode;
  as?: Tag;
  delay?: number;
  className?: string;
}

export function MaskedText({ children, as = "div", delay = 0, className }: MaskedTextProps) {
  const reducedMotion = useReducedMotionSafe();
  const Element = as;

  if (reducedMotion) {
    return <Element className={className}>{children}</Element>;
  }

  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      >
        <Element className={className}>{children}</Element>
      </motion.div>
    </div>
  );
}
