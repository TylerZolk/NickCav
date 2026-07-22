"use client";

import { motion } from "motion/react";
import { seededValues, cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function Waveform({
  seed,
  barCount = 48,
  className,
}: {
  seed: string;
  barCount?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotionSafe();
  const heights = seededValues(seed, barCount, 18, 100);

  return (
    <div className={cn("flex h-16 items-end gap-[3px]", className)}>
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-full min-w-[2px] flex-1 rounded-t-[1px] bg-acid/80"
          style={{ height: `${h}%` }}
          animate={reducedMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={
            reducedMotion
              ? undefined
              : {
                  duration: 1.6 + (i % 5) * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.02,
                }
          }
        />
      ))}
    </div>
  );
}
