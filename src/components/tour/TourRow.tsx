"use client";

import { useState } from "react";
import Image from "next/image";
import type { TourDate } from "@/data/tourDates";
import { formatShowDate, cn } from "@/lib/utils";
import { TicketButton } from "@/components/ui/TicketButton";
import { useIsMobile } from "@/hooks/useIsMobile";

const bgByCategory: Record<TourDate["category"], string> = {
  headline: "/images/tour/tour-headline-bg.jpg",
  festival: "/images/tour/tour-festival-bg.jpg",
  both: "/images/tour/tour-headline-bg.jpg",
  support: "/images/tour/tour-festival-bg.jpg",
};

const categoryLabel: Record<TourDate["category"], string> = {
  headline: "HEADLINE",
  festival: "FESTIVAL",
  both: "HEADLINE + FESTIVAL",
  support: "SUPPORT",
};

export function TourRow({ show }: { show: TourDate }) {
  const [revealed, setRevealed] = useState(false);
  const isMobile = useIsMobile();
  const date = formatShowDate(show.date);

  return (
    <div
      className="group relative isolate border-b border-bone/15 py-6 sm:py-8"
      onMouseEnter={() => !isMobile && setRevealed(true)}
      onMouseLeave={() => !isMobile && setRevealed(false)}
      onClick={() => isMobile && setRevealed((r) => !r)}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-0 transition-opacity duration-300",
          revealed && "opacity-100"
        )}
      >
        <Image
          src={bgByCategory[show.category]}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink" />
      </div>

      <div className="flex flex-col gap-4 px-1 sm:flex-row sm:items-center sm:justify-between sm:px-2">
        <div className="flex items-baseline gap-4 sm:gap-6">
          <span
            className={cn(
              "text-display w-[3ch] text-5xl transition-colors sm:text-6xl lg:text-7xl",
              revealed ? "text-acid" : "text-bone"
            )}
          >
            {date.day}
          </span>
          <div>
            <p className="text-tag text-xs text-bone-dim">
              {date.weekday} &middot; {date.month}
            </p>
            <p className="text-display mt-1 text-xl text-bone sm:text-2xl">{show.city}</p>
            <p className="text-tag text-xs text-bone-dim">
              {show.venue}
              {show.supportingActs && show.supportingActs.length > 0
                ? ` · WITH ${show.supportingActs.join(", ").toUpperCase()}`
                : ""}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 pl-[4.5rem] sm:pl-0">
          <span className="text-tag text-[10px] text-bone-dim/70">{categoryLabel[show.category]}</span>
          <TicketButton href={show.ticketUrl} status={show.ticketStatus} />
        </div>
      </div>
    </div>
  );
}
