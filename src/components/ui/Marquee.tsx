"use client";

import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

export function Marquee({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <div className={cn("marquee-track", reducedMotion && "marquee-paused")}>
        <span className="flex shrink-0 items-center pr-12">{children}</span>
        <span className="flex shrink-0 items-center pr-12" aria-hidden="true">
          {children}
        </span>
      </div>
    </div>
  );
}
