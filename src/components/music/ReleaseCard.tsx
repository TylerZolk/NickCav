"use client";

import { useState } from "react";
import type { Release } from "@/data/releases";
import { ReleaseCover } from "./ReleaseCover";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

const LINK_LABEL: Record<string, string> = {
  spotify: "SPOTIFY",
  appleMusic: "APPLE MUSIC",
  soundcloud: "SOUNDCLOUD",
  youtube: "YOUTUBE",
};

export function ReleaseCard({ release, className }: { release: Release; className?: string }) {
  const isMobile = useIsMobile();
  const [hovered, setHovered] = useState(false);
  const year = new Date(release.releaseDate).getFullYear();
  const links = Object.entries(release.streamingLinks).filter(([, url]) => url);

  return (
    <div
      className={cn("group relative", className)}
      onMouseEnter={() => !isMobile && setHovered(true)}
      onMouseLeave={() => !isMobile && setHovered(false)}
    >
      <ReleaseCover
        release={release}
        className="aspect-square w-full transition-transform duration-300 group-hover:scale-[1.02]"
        titleClassName="text-xl sm:text-2xl"
      />

      {isMobile ? (
        <div className="mt-2 flex items-center justify-between gap-3">
          <div>
            <p className="text-display text-sm text-bone">{release.title}</p>
            <p className="text-tag text-[10px] text-bone-dim">
              {year} &middot; {release.type.toUpperCase()}
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            {links.slice(0, 2).map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-tag text-[10px] text-acid"
              >
                {LINK_LABEL[key]}
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div
          aria-hidden={!hovered}
          className={cn(
            "pointer-events-none absolute inset-0 flex flex-col justify-end p-4 opacity-0 transition-opacity duration-300",
            hovered && "pointer-events-auto bg-ink/75 opacity-100"
          )}
        >
          <p className="text-display text-xl text-bone">{release.title}</p>
          <p className="text-tag text-[10px] text-bone-dim">
            {year} &middot; {release.type.toUpperCase()}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            {links.map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-tag text-[10px] text-acid hover:text-bone"
              >
                {LINK_LABEL[key]}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
