import Image from "next/image";
import { idCard, sections, type SectionId } from "@/data/idCard";
import type { TourDate } from "@/data/tourDates";
import { formatShowDate } from "@/lib/utils";
import { GoldRecord, Guilloche, Seal } from "./SecurityPrint";

const PORTRAIT = "/images/id/nick-id-portrait.jpg";
const LABEL = "text-[max(10px,1.15cqw)] font-medium uppercase leading-tight text-id-navy";

function Destination({ to }: { to: SectionId }) {
  return (
    <span className="inline-flex items-baseline gap-1 whitespace-nowrap text-[max(12px,1.35cqw)] font-bold leading-tight text-id-red underline decoration-1 underline-offset-[3px] group-hover:decoration-2">
      {sections.find((s) => s.id === to)?.label}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </span>
  );
}

/** A numbered license field. With `to` it's a link that flips the card. */
function Field({
  code,
  label,
  to,
  className = "",
  valueClassName,
  children,
}: {
  code: string;
  label: string;
  to?: SectionId;
  className?: string;
  valueClassName: string;
  children: React.ReactNode;
}) {
  const body = (
    <>
      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className={LABEL}>
          <span className="mr-[0.5em] font-bold">{code}</span>
          {label}
        </span>
        {to && <Destination to={to} />}
      </span>
      <span className={`block uppercase ${valueClassName}`}>{children}</span>
    </>
  );
  if (!to) return <div className={className}>{body}</div>;
  return (
    <a
      href={`#${to}`}
      data-opens={to}
      className={`group -mx-2 block rounded-[4px] px-2 py-1 outline-id-navy transition-colors hover:bg-white/70 focus-visible:bg-white/70 focus-visible:outline-2 md:-mx-[0.8cqw] md:px-[0.8cqw] md:py-[0.5cqw] ${className}`}
    >
      {body}
    </a>
  );
}

export function CardFront({ nextShow }: { nextShow: TourDate | null }) {
  const date = nextShow ? formatShowDate(nextShow.date) : null;
  const small = "text-[max(12px,1.6cqw)] font-bold leading-tight";

  return (
    <div className="relative isolate flex h-full flex-col bg-[linear-gradient(105deg,#cfe3f1_0%,#e4e9f2_34%,#f3e2e6_66%,#f4dfc8_100%)] text-id-text">
      <Guilloche className="-z-10" />

      <header className="flex items-center gap-[2.4cqw] px-[4cqw] pt-[4cqw] md:gap-[1.4cqw] md:px-[3cqw] md:pt-[1.9cqw]">
        <Seal className="w-[13cqw] shrink-0 text-id-navy md:w-[8cqw]" />
        <div className="text-id-navy">
          <p className="text-[max(11px,3.4cqw)] font-semibold uppercase leading-none md:text-[1.75cqw]">{idCard.agency}</p>
          <p className="mt-[1cqw] text-[9.2cqw] font-black uppercase leading-[0.9] tracking-[-0.02em] md:mt-[0.5cqw] md:text-[5.4cqw]">
            {idCard.title}
          </p>
        </div>
        <GoldRecord className="ml-auto w-[10cqw] shrink-0 md:w-[5.6cqw]" />
      </header>

      <div className="mx-[4cqw] mt-[3cqw] h-[3px] bg-id-navy md:mx-[3cqw] md:mt-[1.3cqw] md:h-[0.4cqw]" />

      <div className="grid flex-1 grid-cols-[40cqw_minmax(0,1fr)] gap-x-[4.5cqw] gap-y-[3cqw] px-[4cqw] pb-[3cqw] pt-[3.4cqw] md:grid-cols-[28.5cqw_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-[3cqw] md:gap-y-[0.8cqw] md:px-[3cqw] md:pb-[1cqw] md:pt-[1.4cqw]">
        <div className="md:row-span-2">
          <a
            href="#media"
            data-opens="media"
            className="group relative block aspect-[4/5] overflow-hidden border border-id-navy/40 bg-[#dbe8f1] outline-offset-2 outline-id-navy focus-visible:outline-2"
          >
            <Image
              src={PORTRAIT}
              alt="Portrait of Nick Cav"
              fill
              preload
              decoding="sync"
              sizes="(max-width: 767px) 42vw, 330px"
              className="object-cover object-top mix-blend-multiply"
            />
            <span className="absolute bottom-0 right-0 bg-white/90 px-2 py-1 transition-colors group-hover:bg-white">
              <Destination to="media" />
            </span>
          </a>
          <Image
            src="/images/id/signature.png"
            alt="Signed: Nick Cav"
            width={697}
            height={118}
            sizes="(max-width: 767px) 38vw, 300px"
            className="mx-auto mt-[2.6cqw] w-[90%] -rotate-2 md:mt-[1.5cqw]"
          />
        </div>

        <div className="relative flex flex-col justify-between gap-[1cqw] md:gap-0">
          {/* Ghost portrait, like the second photo on a real license */}
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-[24cqw] w-[19.2cqw] opacity-30 mix-blend-multiply [mask-image:radial-gradient(ellipse_52%_56%_at_50%_48%,#000_72%,transparent)] md:block"
          >
            <Image src={PORTRAIT} alt="" fill sizes="200px" className="object-cover object-top grayscale" />
          </div>
          <Field
            code="1"
            label="Last name"
            to="music"
            className="md:w-[36cqw]"
            valueClassName="text-[17.5cqw] font-black leading-[0.92] tracking-[-0.03em] md:text-[9.3cqw]"
          >
            {idCard.lastName}
          </Field>
          <Field
            code="2"
            label="First name"
            to="about"
            className="md:w-[36cqw]"
            valueClassName="text-[17.5cqw] font-black leading-[0.92] tracking-[-0.03em] md:text-[9.3cqw]"
          >
            {idCard.firstName}
          </Field>
        </div>

        <div className="col-span-2 flex flex-col gap-[2.4cqw] border-t border-id-navy/30 pt-[2.4cqw] md:col-span-1 md:justify-between md:gap-0 md:pt-[0.9cqw]">
          <div className="grid gap-x-[2cqw] gap-y-[1.6cqw] md:grid-cols-[1.35fr_1fr]">
            <Field
              code="4b"
              label="Next show"
              to="shows"
              valueClassName="text-[5.4cqw] font-extrabold leading-[1.12] tracking-[-0.01em] md:text-[2.75cqw]"
            >
              {nextShow && date ? (
                <>
                  <span className="block">
                    {date.month} {date.day} {nextShow.date.slice(0, 4)}
                  </span>
                  <span className="block">{nextShow.city}</span>
                </>
              ) : (
                "Dates TBA"
              )}
            </Field>
            <Field
              code="4d"
              label="ID no."
              to="contact"
              valueClassName="text-[5.4cqw] font-extrabold leading-[1.12] tracking-[-0.01em] md:text-[2.75cqw]"
            >
              {idCard.handle}
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-x-[4cqw] gap-y-[2cqw] border-t border-id-navy/30 pt-[2.4cqw] md:grid-cols-[1.35fr_1fr] md:gap-x-[2cqw] md:gap-y-[0.7cqw] md:pt-[1cqw]">
            <Field code="9" label="Class" valueClassName={small}>
              {idCard.class}
            </Field>
            <Field code="8" label="Home" valueClassName={small}>
              {idCard.home}
            </Field>
            <Field code="9a" label="Endorsements" valueClassName={small}>
              {idCard.endorsement}
            </Field>
            <Field code="12" label="Restrictions" valueClassName={small}>
              {idCard.restriction}
            </Field>
          </div>
        </div>
      </div>

      <p className="px-[4cqw] pb-[3cqw] text-[10px] leading-tight text-id-navy/85 md:px-[3cqw] md:pb-[1.3cqw] md:text-[max(10px,1cqw)]">
        {idCard.notice}
      </p>
    </div>
  );
}
