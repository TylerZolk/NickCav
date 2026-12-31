import Image from "next/image";
import { gallery } from "@/data/gallery";
import { releases } from "@/data/releases";
import { site } from "@/data/site";
import { socialLinks } from "@/data/social";
import type { TourDate } from "@/data/tourDates";
import type { SectionId } from "@/data/idCard";
import { formatShowDate } from "@/lib/utils";

const TITLE = "text-[max(24px,3.2cqw)] font-black leading-none tracking-[-0.02em] text-id-navy";
const META = "text-[max(12px,1.3cqw)] leading-snug text-id-text/80";
const BUTTON =
  "inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[4px] bg-id-red px-4 text-[max(13px,1.35cqw)] font-bold text-white outline-offset-2 outline-id-navy transition-colors hover:bg-id-navy focus-visible:outline-2";

/** Sections start hidden, so lazy images would only begin loading after the flip. */
const READY = { loading: "eager", fetchPriority: "low" } as const;

const TICKET_LABEL: Record<TourDate["ticketStatus"], string> = {
  "on-sale": "Get tickets",
  "sold-out": "Sold out",
  "coming-soon": "Coming soon",
};

const CATEGORY_LABEL: Record<TourDate["category"], string> = {
  headline: "Headline",
  festival: "Festival",
  both: "Headline + festival",
  support: "Support",
};

const STREAM_LABEL = {
  spotify: "Spotify",
  appleMusic: "Apple Music",
  soundcloud: "SoundCloud",
  youtube: "YouTube",
} as const;

function Shows({ shows }: { shows: TourDate[] }) {
  return (
    <>
      <h2 className={TITLE}>Upcoming shows</h2>
      {shows.length === 0 && <p className={`mt-4 ${META}`}>No dates announced yet. Check back soon.</p>}
      <ul className="mt-4 border-t-2 border-id-navy">
        {shows.map((show) => {
          const date = formatShowDate(show.date);
          return (
            <li
              key={show.id}
              className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-b border-id-navy/25 py-3 md:grid-cols-[max(84px,10cqw)_minmax(0,1fr)_auto_auto] md:gap-x-6"
            >
              <p className="whitespace-nowrap text-[max(18px,2.2cqw)] font-black leading-none tabular-nums">
                {date.month} {date.day}
                <span className={`mt-1 block font-normal ${META}`}>
                  {date.weekday} {show.date.slice(0, 4)}
                </span>
              </p>
              <div className="min-w-0">
                <p className="text-[max(17px,2cqw)] font-extrabold leading-tight">{show.city}</p>
                <p className={META}>
                  {show.venue}
                  {show.supportingActs?.length ? `, with ${show.supportingActs.join(", ")}` : ""}
                </p>
              </div>
              <p className={`hidden md:block ${META}`}>{CATEGORY_LABEL[show.category]}</p>
              {show.ticketStatus === "on-sale" && show.ticketUrl ? (
                <a
                  href={show.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`col-span-2 md:col-span-1 ${BUTTON}`}
                >
                  {TICKET_LABEL["on-sale"]}
                </a>
              ) : (
                <p className="col-start-2 text-[max(13px,1.35cqw)] font-bold text-id-text/80 md:col-start-auto md:min-w-[9cqw] md:text-center">
                  {show.ticketStatus === "on-sale" ? "Ticket link soon" : TICKET_LABEL[show.ticketStatus]}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Music() {
  return (
    <>
      <h2 className={TITLE}>Music</h2>
      <ul className="mt-4 grid gap-6 border-t-2 border-id-navy pt-4">
        {releases.map((release) => (
          <li key={release.id} className="grid items-center gap-5 md:grid-cols-[27cqw_minmax(0,1fr)] md:gap-8">
            {release.coverImage && (
              <div className="relative aspect-square border border-id-navy/40">
                <Image
                  src={release.coverImage}
                  alt={`${release.title} cover art`}
                  fill
                  {...READY}
                  sizes="(max-width: 767px) 88vw, 300px"
                  className="object-cover"
                />
              </div>
            )}
            <div>
              <p className={`capitalize ${META}`}>
                {release.type}, {release.releaseDate.slice(0, 4)}
              </p>
              <h3 className="mt-1 text-balance text-[max(34px,5.6cqw)] font-black leading-[0.95] tracking-[-0.03em]">
                {release.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {Object.entries(release.streamingLinks).map(([key, url]) =>
                  url ? (
                    <a key={key} href={url} target="_blank" rel="noopener noreferrer" className={BUTTON}>
                      Listen on {STREAM_LABEL[key as keyof typeof STREAM_LABEL]}
                    </a>
                  ) : null
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Media() {
  return (
    <>
      <h2 className={TITLE}>Media</h2>
      <ul className="mt-4 grid grid-cols-2 gap-2 border-t-2 border-id-navy pt-4 md:grid-cols-3 md:gap-3">
        {gallery.map((item) => (
          <li key={item.id}>
            <a
              href={item.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[4/3] overflow-hidden border border-id-navy/40 outline-offset-2 outline-id-navy focus-visible:outline-2"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                {...READY}
                sizes="(max-width: 767px) 45vw, 340px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function About() {
  return (
    <>
      <h2 className={TITLE}>About</h2>
      <div className="mt-4 grid gap-5 border-t-2 border-id-navy pt-4 md:grid-cols-[minmax(0,1fr)_34cqw] md:gap-8">
        <div>
          <p className="max-w-[62ch] text-[max(16px,1.75cqw)] leading-[1.5]">{site.aboutBio}</p>
          <ul className="mt-5 grid gap-1 text-[max(14px,1.5cqw)] font-bold">
            {site.aboutHighlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/3] border border-id-navy/40">
          <Image
            src="/images/press/achievement-1.jpg"
            alt="Nick Cav raising the trophy after winning Red Bull Turn It Up"
            fill
            {...READY}
            sizes="(max-width: 767px) 88vw, 380px"
            className="object-cover object-[50%_25%]"
          />
        </div>
      </div>
    </>
  );
}

function Contact() {
  return (
    <>
      <h2 className="max-w-[14ch] text-balance text-[max(34px,5.6cqw)] font-black leading-[0.95] tracking-[-0.03em] text-id-navy">
        Bring Nick Cav to your city.
      </h2>
      <ul className="mt-6 border-t-2 border-id-navy">
        {socialLinks.map((link) => (
          <li key={link.id} className="border-b border-id-navy/25">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-between py-2 text-[max(18px,2.1cqw)] font-extrabold capitalize outline-id-navy transition-colors hover:text-id-red focus-visible:outline-2"
            >
              {link.label === "INSTAGRAM" ? "Instagram" : link.label === "TIKTOK" ? "TikTok" : "SoundCloud"}
              <span aria-hidden>→</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Panel({ section, shows }: { section: SectionId; shows: TourDate[] }) {
  switch (section) {
    case "shows":
      return <Shows shows={shows} />;
    case "music":
      return <Music />;
    case "media":
      return <Media />;
    case "about":
      return <About />;
    case "contact":
      return <Contact />;
  }
}
