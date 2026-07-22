"use client";

import { useState } from "react";
import { booking } from "@/data/booking";
import { socialLinks } from "@/data/social";
import { site } from "@/data/site";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

export function BookingFooter() {
  const isMobile = useIsMobile();
  const [copied, setCopied] = useState(false);

  const handleEmailClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isMobile) return; // desktop: let the mailto: link behave normally
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(booking.bookingEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${booking.bookingEmail}`;
    }
  };

  return (
    <footer id="contact" className="relative w-full bg-ink px-4 pb-10 pt-24 sm:px-6 lg:px-10">
      <p className="text-display text-[10vw] leading-[0.9] text-bone sm:text-[6vw] lg:text-[4vw]">
        BRING {site.artistName} TO YOUR CITY.
      </p>

      <a
        href={`mailto:${booking.bookingEmail}`}
        onClick={handleEmailClick}
        className={cn(
          "mt-10 block break-all text-display text-[9vw] leading-[0.9] text-acid transition-colors hover:text-bone sm:text-[5vw] lg:text-[3.4vw]",
          !isMobile && "hover-glitch"
        )}
      >
        {booking.bookingEmail}
      </a>

      <span
        className={cn(
          "text-tag mt-3 block text-xs text-bone-dim transition-opacity",
          copied ? "opacity-100" : "opacity-0"
        )}
        aria-live="polite"
      >
        COPIED TO CLIPBOARD
      </span>

      <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-tag text-xs text-bone-dim">MANAGEMENT</p>
          <a
            href={`mailto:${booking.managementEmail}`}
            className="text-tag mt-1 block text-sm text-bone hover:text-acid"
          >
            {booking.managementEmail}
            {booking.managementName ? ` — ${booking.managementName}` : ""}
          </a>
          <a
            href={booking.pressKitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-tag mt-4 inline-block border border-bone/25 px-5 py-2.5 text-[11px] text-bone transition-colors hover:border-acid hover:text-acid"
          >
            {booking.pressKitLabel}
          </a>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {socialLinks.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-tag text-xs text-bone-dim hover:text-acid"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <p className="text-tag mt-16 text-[10px] text-bone-dim/50">
        © {new Date().getFullYear()} {site.artistName}. ALL RIGHTS RESERVED.
      </p>
    </footer>
  );
}
