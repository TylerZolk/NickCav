"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { sections, type SectionId } from "@/data/idCard";
import { site } from "@/data/site";
import type { TourDate } from "@/data/tourDates";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { CardBack } from "./CardBack";
import { CardFront } from "./CardFront";

const SPRING = { damping: 26, stiffness: 170, mass: 0.6 };
/* Each face floats a hair (too little to blur text) off the wrappers' shared plane, and the wrappers ignore the
 * pointer. Without that, clicks can land on an invisible coplanar layer. */
const FACE = "pointer-events-auto [grid-area:1/1] overflow-hidden rounded-[3.6cqw] [backface-visibility:hidden] md:rounded-[2.6cqw]";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** The open section lives in the URL hash, so links and the back button work. */
function useSection(): SectionId | null {
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash.slice(1),
    () => ""
  );
  return sections.find((s) => s.id === hash)?.id ?? null;
}

/** The whole site: one ID card. The front links to sections, which are printed
 * on the back. Sized in `cqw` (percent of the card's width) so it scales as one
 * object: landscape from `md` up, upright and page-scrolling below. */
export function IdSite({ shows }: { shows: TourDate[] }) {
  const section = useSection();
  const flipped = section !== null;

  // Keeps the last section printed on the back while the card turns to the front.
  const [printed, setPrinted] = useState<SectionId | null>(null);
  if (section && section !== printed) setPrinted(section);

  const rootRef = useRef<HTMLDivElement>(null);
  const previous = useRef<SectionId | null>(null);
  useEffect(() => {
    if (section === previous.current) return;
    const from = previous.current;
    previous.current = section;
    window.scrollTo({ top: 0, behavior: "instant" });
    const target = section ? `[data-panel="${section}"]` : `[data-opens="${from}"]`;
    const element = rootRef.current?.querySelector<HTMLElement>(target);
    element?.focus({ preventScroll: true });
    element?.parentElement?.scrollTo({ top: 0, behavior: "instant" });
  }, [section]);

  useEffect(() => {
    if (!flipped) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") window.location.hash = "";
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipped]);

  const reducedMotion = useReducedMotionSafe();
  const finePointer = useMediaQuery("(pointer: fine)");
  const tilts = finePointer && !reducedMotion && !flipped;
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const x = useSpring(pointerX, SPRING);
  const y = useSpring(pointerY, SPRING);
  const rotateY = useTransform(x, [0, 1], [-5, 5]);
  const rotateX = useTransform(y, [0, 1], [4, -4]);
  const foilX = useTransform(x, [0, 1], [100, 0]);
  const foilPosition = useMotionTemplate`${foilX}% 50%`;

  const settle = useCallback(() => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  }, [pointerX, pointerY]);
  // Square the card up when it flips, so the back is flat to read and click.
  useEffect(settle, [flipped, settle]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tilts) return settle();
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <main className="id-site grid min-h-[100svh] place-items-center overflow-x-clip px-4 py-6 font-id">
      <h1 className="sr-only">
        {site.artistName}, {site.tagline}
      </h1>

      <div
        ref={rootRef}
        onPointerMove={handleMove}
        onPointerLeave={settle}
        className="@container w-full max-w-[430px] [perspective:1800px] md:w-[min(94vw,1120px,max(700px,calc((100svh-56px)*1.586)))] md:max-w-none"
      >
        <motion.div className="pointer-events-none [transform-style:preserve-3d]" style={{ rotateX, rotateY }}>
          <div
            className="relative grid transition-transform duration-700 ease-[cubic-bezier(0.3,0.1,0.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none md:aspect-[1.586]"
            style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
          >
            <div
              inert={flipped}
              className={`${FACE} relative self-start [transform:translateZ(0.02px)] shadow-[0_24px_60px_-12px_rgba(8,28,50,0.6)] md:h-full md:min-h-0`}
            >
              <CardFront nextShow={shows[0] ?? null} />
              {/* Holographic laminate: shifts as the card tilts */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-45 mix-blend-soft-light"
                style={{
                  backgroundImage:
                    "linear-gradient(115deg, transparent 30%, #6fe3ff 42%, #fff 48%, #ff9ad5 54%, #ffe98a 60%, transparent 72%)",
                  backgroundSize: "240% 100%",
                  backgroundPosition: foilPosition,
                }}
              />
            </div>

            {/* While hidden, the back is taken out of flow so it can't stretch the card */}
            <div
              inert={!flipped}
              className={`${FACE} shadow-[0_24px_60px_-12px_rgba(8,28,50,0.6)] [transform:rotateY(180deg)_translateZ(0.02px)] md:h-full md:min-h-0 ${
                flipped ? "relative" : "absolute inset-0"
              }`}
            >
              <CardBack section={section ?? printed} shows={shows} />
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
