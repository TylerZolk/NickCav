"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import type { TourDate } from "@/data/tourDates";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { IdCard } from "./IdCard";

export function Hero({ nextShow }: { nextShow: TourDate | null }) {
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
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-ink px-4 pb-12 pt-28 md:pt-32"
    >
      <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
        <Image
          src="/images/hero/hero-main.jpg"
          alt="NICK CAV, arms raised, facing a packed crowd mid-set"
          fill
          preload
          sizes="100vw"
          className="object-cover object-[65%_20%] sm:object-[50%_15%]"
        />
      </motion.div>

      {/* Legibility gradients */}
      <div className="absolute inset-0 bg-ink/20" />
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

      <IdCard nextShow={nextShow} />
    </section>
  );
}
