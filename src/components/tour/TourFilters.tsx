"use client";

import { cn } from "@/lib/utils";

const options = [
  { id: "all", label: "ALL SHOWS" },
  { id: "festival", label: "FESTIVALS" },
  { id: "headline", label: "HEADLINE SHOWS" },
  { id: "support", label: "SUPPORT SHOWS" },
] as const;

export type TourFilterId = (typeof options)[number]["id"];

export function TourFilters({
  active,
  onChange,
}: {
  active: TourFilterId;
  onChange: (id: TourFilterId) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={cn(
            "text-tag border px-4 py-2 text-[11px] transition-colors",
            active === opt.id
              ? "border-acid bg-acid text-ink"
              : "border-bone/20 text-bone-dim hover:border-bone/50 hover:text-bone"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
