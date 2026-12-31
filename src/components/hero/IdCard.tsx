"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { site } from "@/data/site";
import type { TourDate } from "@/data/tourDates";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { LogoMark } from "@/components/ui/LogoMark";
import { cn, formatShowDate, seededValues } from "@/lib/utils";

const PORTRAIT = "/images/id/nick-id-portrait.jpg";
const SPRING = { damping: 24, stiffness: 180, mass: 0.6 };

/** Security-print line pattern: phase-shifted sine waves, rounded so the
 * server and client render identical markup. */
const GUILLOCHE = Array.from({ length: 16 }, (_, line) =>
  Array.from({ length: 81 }, (_, i) => {
    const x = i * 12.5;
    const y = 315 + Math.sin(i / 7 + line * 0.32) * (70 + line * 13) + Math.sin(i / 3.1) * 16;
    return `${i ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }).join("")
);

/** Alternating bar/gap widths, as flex-grow weights. */
const BARCODE = seededValues("nick-cav", 61, 1, 4.4).map(Math.floor);

/** The small "go here" chip that marks every field on the card as a link. */
function Destination({ children, className = "" }: { children: string; className?: string }) {
  // Joined by hand: tailwind-merge reads .text-tag/.text-display as font sizes
  // and drops them when a text-[size] follows.
  return (
    <span
      className={`text-tag inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-ink px-2 py-1.5 text-[10px] leading-none tracking-[0.08em] text-acid @min-[860px]:tracking-[0.12em] @min-[860px]:text-[11px] ${className}`}
    >
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-y-0.5">
        ↓
      </span>
    </span>
  );
}

function Field({
  href,
  label,
  value,
  destination,
  size,
  className,
}: {
  href: string;
  label: string;
  value: string;
  destination: string;
  size: "name" | "detail";
  className?: string;
}) {
  const isName = size === "name";
  // Long city names step down a size so they stay on one line.
  const detailSize = value.length > 24 ? "md:text-[2.3cqw]" : "md:text-[2.8cqw]";
  return (
    <a
      href={href}
      className={cn(
        "group grid min-h-0 min-w-0 content-between items-start justify-items-start gap-y-1.5 px-3 py-2.5 outline-none transition-colors hover:bg-acid focus-visible:bg-acid md:grid-cols-[minmax(0,1fr)_auto] md:gap-y-[0.4cqw] md:px-[1.6cqw] md:py-[1.2cqw]",
        !isName && "grid-cols-[minmax(0,1fr)_auto]",
        className
      )}
    >
      <span className="text-tag whitespace-nowrap text-[10px] font-medium leading-[22px] tracking-[0.08em] text-ink/80 @min-[860px]:tracking-[0.12em] @min-[860px]:text-[11px]">
        {label}
      </span>
      {/* On phones the two names sit side by side, so their chip drops below. */}
      <Destination className={isName ? "row-start-3 md:col-start-2 md:row-start-1" : "col-start-2 row-start-1"}>
        {destination}
      </Destination>
      <span
        className={`text-display row-start-2 block max-w-full text-ink ${
          isName
            ? "text-[23cqw] md:col-span-2 md:text-[15.6cqw] md:leading-[0.98]"
            : `col-span-2 text-[7cqw] md:truncate md:leading-[1.2] ${detailSize}`
        }`}
      >
        {value}
      </span>
    </a>
  );
}

/** Hero ID card: every printed detail jumps to a section of the page. Sizes
 * are in `cqw` (percent of the card's own width) so it scales as one object —
 * a landscape card from `md` up, a portrait badge below. */
export function IdCard({ nextShow }: { nextShow: TourDate | null }) {
  const reducedMotion = useReducedMotionSafe();
  const finePointer = useMediaQuery("(pointer: fine)");
  const tilts = finePointer && !reducedMotion;

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const x = useSpring(pointerX, SPRING);
  const y = useSpring(pointerY, SPRING);
  const rotateY = useTransform(x, [0, 1], [-6, 6]);
  const rotateX = useTransform(y, [0, 1], [5, -5]);
  const sheenX = useTransform(x, [0, 1], [110, -10]);
  const sheenPosition = useMotionTemplate`${sheenX}% 0%`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tilts) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };
  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const date = nextShow ? formatShowDate(nextShow.date) : null;

  return (
    <div
      className="@container relative z-10 w-full max-w-[400px] [perspective:1400px] md:w-[min(92vw,960px,max(680px,calc((100svh-190px)*1.586)))] md:max-w-none"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <h1 className="sr-only">
        {site.artistName}, {site.tagline}
      </h1>

      <motion.div className="relative" style={{ rotateX, rotateY, rotate: -1.2 }}>
        <div className="relative isolate overflow-hidden rounded-[4cqw] bg-bone text-ink shadow-[0_30px_80px_-10px_rgba(0,0,0,0.85)] md:aspect-[1.586] md:rounded-[2.4cqw]">
          <svg
            aria-hidden
            viewBox="0 0 1000 630"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
          >
            {GUILLOCHE.map((d) => (
              <path key={d} d={d} fill="none" stroke="#2f7fa3" strokeOpacity="0.2" strokeWidth="1" />
            ))}
          </svg>

          <div className="flex h-full flex-col px-3 pb-3 pt-[12cqw] md:px-[2.6cqw] md:pb-[2cqw] md:pt-[2.2cqw]">
            <div className="flex items-center justify-between px-1 pb-2.5 md:h-[5cqw] md:px-0 md:pb-[1.4cqw]">
              <span className="text-display text-xl md:text-[3.3cqw]">Artist ID</span>
              <span className="text-tag text-[10px] tracking-[0.14em] md:text-[max(10px,1.3cqw)]">
                {site.tagline}
              </span>
            </div>

            <div className="grid min-h-0 flex-1 border border-ink/25 md:grid-cols-[34cqw_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)]">
              <a
                href="#media"
                className="group relative block aspect-[5/4] overflow-hidden bg-white outline-none ring-inset focus-visible:ring-4 focus-visible:ring-acid md:aspect-auto md:h-full"
              >
                <Image
                  src={PORTRAIT}
                  alt="Portrait of Nick Cav"
                  fill
                  preload
                  decoding="sync"
                  sizes="(max-width: 767px) 92vw, 320px"
                  className="object-cover object-[50%_12%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <Destination className="absolute bottom-2.5 left-2.5 md:bottom-[1.1cqw] md:left-[1.1cqw]">
                  Media
                </Destination>
              </a>

              <div className="flex min-h-0 min-w-0 flex-col border-t border-ink/25 md:border-l md:border-t-0">
                <div className="relative grid min-h-0 flex-1 grid-cols-2 md:grid-cols-1 md:grid-rows-2">
                  {/* Ghost portrait, like the second photo printed on a real ID */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute bottom-0 right-[9.5cqw] z-10 hidden h-[28cqw] w-[22.4cqw] opacity-25 mix-blend-multiply md:block"
                  >
                    <Image src={PORTRAIT} alt="" fill sizes="220px" className="object-cover object-top grayscale" />
                  </div>
                  <Field href="#about" label="First name" value="Nick" destination="About" size="name" />
                  <Field
                    href="#music"
                    label="Last name"
                    value="Cav"
                    destination="Music"
                    size="name"
                    className="border-l border-ink/25 md:border-l-0 md:border-t"
                  />
                </div>
                <div className="grid border-t border-ink/25 md:grid-cols-[1.1fr_1fr]">
                  <Field
                    href="#tour"
                    label="Next show"
                    value={nextShow && date ? `${date.month} ${date.day} ${nextShow.city}` : "Dates TBA"}
                    destination="Shows"
                    size="detail"
                  />
                  <Field
                    href="#contact"
                    label="Instagram"
                    value="@nick.cav"
                    destination="Contact"
                    size="detail"
                    className="border-t border-ink/25 md:border-l md:border-t-0"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 px-1 pt-3 md:px-0 md:pt-[1.5cqw]">
              <span className="text-tag whitespace-nowrap text-[10px] tracking-[0.12em] md:text-[max(10px,1.2cqw)]">
                {site.baseCity}
              </span>
              <span aria-hidden className="flex h-6 w-[34cqw] shrink-0 md:h-[3cqw] md:w-[19cqw]">
                {BARCODE.map((w, i) => (
                  <span key={i} className={i % 2 ? "" : "bg-ink"} style={{ flex: `${w} 0 0px` }} />
                ))}
              </span>
            </div>
          </div>

          {/* Laminate sheen: a band of light that slides as the card tilts */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 mix-blend-soft-light"
            style={{
              backgroundImage:
                "linear-gradient(112deg, transparent 38%, rgba(63,199,255,0.18) 45%, rgba(255,255,255,0.7) 50%, rgba(63,199,255,0.18) 55%, transparent 62%)",
              backgroundSize: "260% 100%",
              backgroundPosition: sheenPosition,
            }}
          />
        </div>

        <LogoMark
          preload
          sizes="(max-width: 767px) 220px, 340px"
          className="pointer-events-none absolute left-1/2 top-0 w-[56cqw] -translate-x-1/2 -translate-y-1/2 rotate-[1.5deg] drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)] md:w-[34cqw]"
        />
      </motion.div>
    </div>
  );
}
