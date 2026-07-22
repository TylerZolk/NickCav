import { releases } from "@/data/releases";
import { ReleaseCover } from "./ReleaseCover";
import { Waveform } from "./Waveform";

const STREAM_LABELS = {
  spotify: "SPOTIFY",
  appleMusic: "APPLE MUSIC",
  soundcloud: "SOUNDCLOUD",
  youtube: "YOUTUBE",
} as const;

export function FeaturedRelease() {
  const featured = releases.find((r) => r.isFeatured) ?? releases[0];
  if (!featured) return null;
  const year = new Date(featured.releaseDate).getFullYear();

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
      <ReleaseCover
        release={featured}
        priority
        className="aspect-square w-full"
        titleClassName="text-4xl sm:text-5xl lg:text-6xl"
      />

      <div>
        <p className="text-tag text-xs text-acid">NEW RELEASE — {year}</p>
        <h3 className="text-display mt-2 text-[13vw] leading-[0.85] text-bone sm:text-[7vw] lg:text-[4.5vw]">
          {featured.title}
        </h3>
        <p className="text-tag mt-3 text-xs uppercase text-bone-dim">{featured.type}</p>

        <Waveform seed={featured.waveformSeed} className="mt-8" />

        <div className="mt-8 flex flex-wrap gap-3">
          {Object.entries(featured.streamingLinks).map(([key, url]) =>
            url ? (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-tag border border-bone/25 px-5 py-2.5 text-[11px] text-bone transition-colors hover:border-acid hover:text-acid"
              >
                {STREAM_LABELS[key as keyof typeof STREAM_LABELS]}
              </a>
            ) : null
          )}
        </div>
      </div>
    </div>
  );
}
