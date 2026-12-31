import Image from "next/image";
import { idCard, sections, type SectionId } from "@/data/idCard";
import type { TourDate } from "@/data/tourDates";
import { Backdrop, GoldRecord, KeystoneBadge } from "./SecurityPrint";

const CUTOUT = "/images/id/nick-id-cutout.webp";

const SIZE = {
  lg: "text-[7.4cqw] md:text-[4.1cqw]",
  md: "text-[4.6cqw] md:text-[2.6cqw]",
  sm: "text-[3.7cqw] md:text-[2.05cqw]",
};

function Destination({ to }: { to: SectionId }) {
  return (
    <span className="inline-flex items-baseline gap-1 whitespace-nowrap text-[max(13px,1.45cqw)] font-bold text-id-red underline decoration-1 underline-offset-[3px] group-hover:decoration-2">
      {sections.find((s) => s.id === to)?.label}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </span>
  );
}

/** One printed line: grey field number, navy label, black value. With `to` it's
 * a link that flips the card. */
function Row({
  code,
  label,
  srLabel,
  size,
  to,
  children,
}: {
  code: string;
  label?: string;
  srLabel?: string;
  size: keyof typeof SIZE;
  to?: SectionId;
  children: React.ReactNode;
}) {
  const body = (
    <>
      <span aria-hidden className="w-[4.6cqw] shrink-0 text-right text-[max(10px,1.5cqw)] text-id-text/65 md:w-[2.4cqw]">
        {code}
      </span>
      <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-[1.8cqw] md:gap-x-[0.8cqw]">
        {srLabel && <span className="sr-only">{srLabel}</span>}
        {label && <span className="text-[max(11px,1.75cqw)] font-bold uppercase text-id-navy">{label}:</span>}
        <span className={`font-bold uppercase leading-[1.08] ${SIZE[size]}`}>{children}</span>
        {to && (
          <span className="ml-auto pl-2 md:ml-[0.6cqw] md:pl-0">
            <Destination to={to} />
          </span>
        )}
      </span>
    </>
  );
  const layout = "flex items-baseline gap-[1.4cqw] md:gap-[0.5cqw]";
  if (!to) return <div className={layout}>{body}</div>;
  return (
    <a
      href={`#${to}`}
      data-opens={to}
      className={`group -mr-1 rounded-[4px] py-[1.7cqw] pr-1 outline-id-navy transition-colors hover:bg-white/75 focus-visible:bg-white/75 focus-visible:outline-2 md:py-[0.5cqw] ${layout}`}
    >
      {body}
    </a>
  );
}

export function CardFront({ nextShow }: { nextShow: TourDate | null }) {
  const [year, month, day] = nextShow ? nextShow.date.split("-") : [];

  return (
    <div className="relative isolate h-full text-id-text">
      <Backdrop record className="-z-10" />

      <div className="flex h-full flex-col px-[4.4cqw] pb-[3.4cqw] pt-[5cqw] md:block md:p-0">
        {/* Name plate: the logo handwriting, where a state's name would go */}
        <div className="relative w-[62cqw] md:absolute md:left-[4.4cqw] md:top-[4.3cqw] md:w-[40cqw]">
          <div className="h-[11cqw] bg-id-navy md:h-[7.4cqw]" />
          <div
            role="img"
            aria-label="Nick Cav"
            className="absolute left-[2.5%] top-1/2 w-[98%] -translate-y-[62%] -rotate-[3deg] [filter:drop-shadow(0_0.35cqw_0_#10224d)_drop-shadow(0.25cqw_0_0_#10224d)_drop-shadow(-0.2cqw_-0.15cqw_0_#10224d)]"
          >
            <div className="aspect-[697/118] bg-[linear-gradient(#fffdf4,#f6dfa6)] [mask-image:url(/images/id/signature.png)] [mask-size:100%_100%]" />
          </div>
        </div>
        <p className="mt-[1.2cqw] text-[3.3cqw] font-bold text-id-navy md:absolute md:right-[55.6cqw] md:top-[11.9cqw] md:mt-0 md:text-[1.65cqw]">
          {idCard.class}, {idCard.state}
        </p>
        <p className="mt-[2cqw] text-[7cqw] font-extrabold uppercase leading-none text-id-navy md:absolute md:right-[4.4cqw] md:top-[3.9cqw] md:mt-0 md:text-[4.05cqw]">
          {idCard.title}
        </p>
        <GoldRecord className="absolute right-[4.4cqw] top-[4.6cqw] w-[13cqw] md:right-[4.6cqw] md:top-[10.2cqw] md:w-[7.2cqw]" />

        <div className="mt-[3.4cqw] grid grid-cols-[36cqw_minmax(0,1fr)] items-start gap-x-[2cqw] md:contents">
          <a
            href="#media"
            data-opens="media"
            className="group relative block aspect-[3/4] overflow-hidden bg-[linear-gradient(#3aa9d6,#7ccbe6)] outline-offset-2 outline-id-navy focus-visible:outline-2 md:absolute md:left-[4.9cqw] md:top-[14.5cqw] md:aspect-auto md:h-[36.8cqw] md:w-[27.5cqw]"
          >
            <Image
              src={CUTOUT}
              alt="Portrait of Nick Cav"
              fill
              preload
              decoding="sync"
              sizes="(max-width: 767px) 48vw, 400px"
              className="origin-[50%_30%] scale-[1.24] object-cover object-top"
            />
            <span className="absolute bottom-[1.6cqw] left-[1cqw] rotate-180 text-[4.2cqw] font-extrabold uppercase leading-none tracking-[0.02em] text-white [writing-mode:vertical-rl] md:bottom-[1cqw] md:left-[0.7cqw] md:text-[2.7cqw]">
              Parody
            </span>
            <span className="absolute bottom-0 right-0 bg-white/90 px-2 py-1 leading-tight transition-colors group-hover:bg-white">
              <Destination to="media" />
            </span>
          </a>

          <div className="flex flex-col md:absolute md:left-[33.4cqw] md:top-[14.1cqw] md:w-[45cqw]">
            <Row code="4d" label="ID" size="md" to="contact">
              {idCard.handle}
            </Row>
            <Row code="1" srLabel="Last name:" size="lg" to="music">
              {idCard.lastName}
            </Row>
            <Row code="2" srLabel="First name:" size="lg" to="about">
              {idCard.firstName}
            </Row>
            <Row code="8" srLabel="Home:" size="sm">
              {idCard.home}
            </Row>
          </div>
        </div>

        <div className="mt-[2cqw] flex flex-col gap-[0.9cqw] md:absolute md:left-[33.4cqw] md:top-[31.6cqw] md:mt-0 md:w-[45cqw] md:gap-[0.35cqw]">
          <Row code="4b" label="Next show" size="md" to="shows">
            {nextShow ? (
              <>
                <time dateTime={nextShow.date}>
                  {month}/{day}/{year}
                </time>
                <span className="block text-[3.7cqw] md:text-[2.05cqw]">{nextShow.city}</span>
              </>
            ) : (
              "Dates TBA"
            )}
          </Row>
          <Row code="9" label="Class" size="sm">
            {idCard.class}
          </Row>
          <Row code="9a" label="End" size="sm">
            {idCard.endorsement}
          </Row>
          <Row code="12" label="Restr" size="sm">
            {idCard.restriction}
          </Row>
        </div>

        <div className="mt-[3cqw] flex items-center justify-between md:contents">
          <Image
            src="/images/id/signature.png"
            alt="Signed: Nick Cav"
            width={697}
            height={118}
            sizes="(max-width: 767px) 40vw, 320px"
            className="w-[42cqw] -rotate-2 md:absolute md:left-[6cqw] md:top-[53.2cqw] md:w-[25cqw]"
          />
          <KeystoneBadge className="w-[13cqw] md:absolute md:left-[66.5cqw] md:top-[47.6cqw] md:w-[10.4cqw]" />
          {/* Second portrait in a circle */}
          <div
            aria-hidden
            className="relative aspect-square w-[21cqw] overflow-hidden rounded-full border border-id-text/70 bg-[radial-gradient(circle_at_50%_40%,#fdf9e6,#ecd98c)] md:absolute md:right-[5.6cqw] md:top-[36.4cqw] md:w-[14.8cqw]"
          >
            <Image
              src={CUTOUT}
              alt=""
              fill
              sizes="170px"
              className="origin-[50%_24%] translate-y-[9%] object-cover object-top"
            />
          </div>
        </div>

        <p className="mt-[3cqw] text-[10px] font-semibold leading-tight md:absolute md:bottom-[1.9cqw] md:right-[4.4cqw] md:mt-0 md:text-[max(10px,1.05cqw)]">
          {idCard.notice}
        </p>
      </div>
    </div>
  );
}
