"use client";

import { useMemo, useState } from "react";
import type { TourDate } from "@/data/tourDates";
import { TourFilters, type TourFilterId } from "./TourFilters";
import { TourRow } from "./TourRow";

export function TourList({ shows }: { shows: TourDate[] }) {
  const [filter, setFilter] = useState<TourFilterId>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return shows;
    return shows.filter((t) => t.category === filter || t.category === "both");
  }, [shows, filter]);

  return (
    <section id="tour" className="relative w-full bg-ink px-4 py-24 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-display text-[11vw] leading-[0.85] text-bone sm:text-[7vw] lg:text-[4.2vw]">
          UPCOMING SHOWS
        </h2>
        <TourFilters active={filter} onChange={setFilter} />
      </div>

      <div className="mt-10 border-t border-bone/15">
        {filtered.map((show) => (
          <TourRow key={show.id} show={show} />
        ))}
        {filtered.length === 0 && (
          <p className="text-tag py-10 text-sm text-bone-dim">
            NO SHOWS IN THIS CATEGORY YET — CHECK BACK SOON.
          </p>
        )}
      </div>
    </section>
  );
}
