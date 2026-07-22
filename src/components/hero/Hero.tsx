"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/data/site";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { LogoMark } from "@/components/ui/LogoMark";

export function Hero() {
  const reducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 90]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion ? 1 : 1.12]);

  useEffect(() => {
    if (reducedMotion) return;
    const fine = window.matchMedia("(pointer: fine)").matches;

    if (!fine) {
      spotRef.current?.style.setProperty("--spot-x", "50%");
      spotRef.current?.style.setProperty("--spot-y", "28%");
      return;
    }

    const handleMove = (e: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect || !spotRef.current) return;
      const xPct = ((e.clientX - rect.left) / rect.width) * 100;
      const yPct = ((e.clientY - rect.top) / rect.height) * 100;
      spotRef.current.style.setProperty("--spot-x", `${xPct}%`);
      spotRef.current.style.setProperty("--spot-y", `${yPct}%`);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink"
    >
      <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
        <Image
          src="/images/hero/hero-main.jpg"
          alt="CAV, arms raised, facing a packed crowd mid-set"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_20%] sm:object-[50%_15%]"
        />
      </motion.div>

      {/* Legibility gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-transparent" />

      {/* Cursor-reactive spotlight (desktop) / single reveal sweep (mobile) */}
      <div
        ref={spotRef}
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(38rem circle at var(--spot-x, 50%) var(--spot-y, 30%), rgba(205,250,63,0.16), transparent 62%)",
        }}
      />

      {/* Top-left supporting copy */}
      <div className="absolute left-4 top-16 z-10 sm:left-6 sm:top-20">
        <p className="text-tag text-[11px] text-bone/80 sm:text-xs">{site.tagline}</p>
        <p className="text-tag mt-1 text-[11px] text-acid sm:text-xs">{site.baseCity}</p>
      </div>

      {/* Enormous wordmark, cropped by viewport edges. The drop-shadow lives on
          this wrapper (not on the mix-blend-screen element itself) — filter and
          mix-blend-mode on the same element produced a ghosted double-render. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center px-4 drop-shadow-[0_8px_40px_rgba(0,0,0,0.55)] sm:bottom-[12%]">
        <LogoMark
          priority
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 78vw, 62vw"
          className="aspect-[16/9] w-[92vw] max-w-[1200px] sm:w-[78vw] lg:w-[62vw]"
        />
      </div>
    </section>
  );
}
