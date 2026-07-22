import Image from "next/image";
import type { Release } from "@/data/releases";
import { hashString, cn } from "@/lib/utils";

const ACCENTS = ["bg-acid text-ink", "bg-flash-blue text-ink", "bg-bone text-ink"] as const;

/** No real cover art exists yet, so releases without `coverImage` get a
 * designed typographic cover (accent + grain + title) instead of an image
 * placeholder box — this is meant to read as an intentional look, and swaps
 * automatically for real artwork if one is later added at `coverImage`. */
export function ReleaseCover({
  release,
  className,
  priority,
  titleClassName,
}: {
  release: Release;
  className?: string;
  priority?: boolean;
  titleClassName?: string;
}) {
  if (release.coverImage) {
    return (
      <div className={cn("relative overflow-hidden bg-ink-2", className)}>
        <Image
          src={release.coverImage}
          alt={`${release.title} cover art`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority={priority}
        />
      </div>
    );
  }

  const accent = ACCENTS[hashString(release.waveformSeed) % ACCENTS.length];

  return (
    <div className={cn("relative flex items-end overflow-hidden p-5", accent, className)}>
      <div className="grain-static" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
      <p className={cn("text-display relative z-10 leading-[0.88]", titleClassName ?? "text-3xl sm:text-4xl")}>
        {release.title}
      </p>
    </div>
  );
}
