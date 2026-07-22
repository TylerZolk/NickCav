"use client";

import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

export function GrainOverlay() {
  const reducedMotion = useReducedMotionSafe();
  const isMobile = useIsMobile();
  const animated = !reducedMotion && !isMobile;

  return <div aria-hidden className={cn("grain-layer", animated && "grain-animated")} />;
}
