"use client";

import { cn } from "@/lib/utils";

type TicketStatus = "on-sale" | "sold-out" | "coming-soon";

const statusLabel: Record<TicketStatus, string> = {
  "on-sale": "GET TICKETS",
  "sold-out": "SOLD OUT",
  "coming-soon": "COMING SOON",
};

export function TicketButton({
  href,
  status,
  className,
}: {
  href?: string;
  status: TicketStatus;
  className?: string;
}) {
  const disabled = status !== "on-sale" || !href;
  const label = statusLabel[status];

  const classes = cn(
    "inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-tag text-xs sm:text-sm font-semibold transition-colors",
    disabled
      ? "border border-bone-dim/40 text-bone-dim/60 cursor-not-allowed"
      : "bg-acid text-ink hover:bg-bone",
    className
  );

  if (disabled) {
    return <span className={classes}>{label}</span>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      onClick={(e) => e.stopPropagation()}
    >
      {label}
    </a>
  );
}
