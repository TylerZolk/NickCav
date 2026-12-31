import { idCard, sections, type SectionId } from "@/data/idCard";
import { site } from "@/data/site";
import type { TourDate } from "@/data/tourDates";
import { LogoMark } from "@/components/ui/LogoMark";
import { Barcode, Guilloche } from "./SecurityPrint";
import { Panel } from "./panels";

const STRIPE_LINK =
  "flex min-h-12 items-center whitespace-nowrap px-[1.6cqw] text-[clamp(11px,3.2cqw,14px)] font-semibold outline-white transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 md:px-[1.5cqw] md:text-[max(13px,1.45cqw)]";

export function CardBack({ section, shows }: { section: SectionId | null; shows: TourDate[] }) {
  return (
    <div className="relative isolate flex h-full flex-col bg-[linear-gradient(105deg,#ebf2f8,#f5f5f2_55%,#fbf1d3)] text-id-text">
      <Guilloche className="-z-10 opacity-45" />

      {/* The magnetic stripe is the menu */}
      <nav
        aria-label="Card sections"
        className="mt-[3.4cqw] flex shrink-0 items-stretch justify-between bg-[#141416] px-[1.4cqw] text-white md:mt-[2.6cqw] md:h-[7.4cqw] md:justify-start md:px-[1.5cqw]"
      >
        <a href="#" className={`${STRIPE_LINK} text-white hover:text-[#ffd98a] md:mr-auto`}>
          <span aria-hidden className="mr-1">
            ←
          </span>
          Front
        </a>
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={section === id ? "true" : undefined}
            className={`${STRIPE_LINK} ${section === id ? "bg-white text-[#141416]" : "text-white/85 hover:text-white"}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="min-h-0 flex-1 px-[4.5cqw] py-[5cqw] md:overflow-y-auto md:overscroll-contain md:px-[3cqw] md:py-[2.2cqw]">
        {/* Every section stays in the markup so search engines can read it */}
        {sections.map(({ id }) => (
          <section key={id} data-panel={id} tabIndex={-1} hidden={section !== id} className="outline-none">
            <Panel section={id} shows={shows} />
          </section>
        ))}
      </div>

      <footer className="flex shrink-0 items-center gap-[3cqw] border-t border-id-navy/25 px-[4.5cqw] py-[3cqw] md:gap-[2cqw] md:px-[3cqw] md:py-[1.1cqw]">
        <LogoMark className="w-[27cqw] shrink-0 -rotate-2 md:w-[15cqw]" sizes="(max-width: 767px) 110px, 170px" />
        <div className="min-w-0 flex-1">
          <p aria-hidden className="overflow-hidden whitespace-nowrap font-id-mono text-[max(10px,1.35cqw)] leading-tight">
            {idCard.machineLine}
          </p>
          <p className="mt-1 text-[max(10px,1cqw)] leading-tight text-id-text/80">
            © {new Date().getFullYear()} {site.artistName}. {idCard.notice}
          </p>
        </div>
        <Barcode className="hidden h-[4.6cqw] w-[24cqw] shrink-0 md:block" />
      </footer>
    </div>
  );
}
