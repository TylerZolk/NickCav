import Image from "next/image";
import { tourDates } from "@/data/tourDates";
import { site } from "@/data/site";
import { formatShowDate } from "@/lib/utils";
import { MaskedText } from "@/components/ui/MaskedText";
import { TicketButton } from "@/components/ui/TicketButton";

export function NextShow() {
  const show = tourDates.find((t) => t.id === site.nextShowId) ?? tourDates[0];
  if (!show) return null;
  const date = formatShowDate(show.date);

  return (
    <section className="relative flex min-h-[85vh] w-full items-end overflow-hidden bg-ink">
      <Image
        src="/images/next-show/next-show-bg.jpg"
        alt="Fisheye view from the DJ booth over a packed, lit-up crowd"
        fill
        sizes="100vw"
        className="object-cover object-[50%_45%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />

      <div className="relative z-10 w-full px-4 pb-16 pt-32 sm:px-6 lg:px-10 lg:pb-20">
        <MaskedText as="p" className="text-tag text-xs text-acid sm:text-sm">
          NEXT SHOW
        </MaskedText>

        <MaskedText
          as="h2"
          delay={0.08}
          className="text-display mt-2 text-[13vw] text-bone sm:text-[9vw] lg:text-[7vw]"
        >
          {show.city}
        </MaskedText>

        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <MaskedText as="p" delay={0.14} className="text-display text-3xl text-bone sm:text-4xl">
              {date.full}
            </MaskedText>
            <MaskedText as="p" delay={0.18} className="text-tag mt-2 text-sm text-bone-dim">
              {show.venue}
            </MaskedText>
            {show.supportingActs && show.supportingActs.length > 0 && (
              <MaskedText as="p" delay={0.22} className="text-tag mt-1 text-xs text-bone-dim/80">
                WITH {show.supportingActs.join(", ").toUpperCase()}
              </MaskedText>
            )}
          </div>

          <TicketButton href={show.ticketUrl} status={show.ticketStatus} className="w-fit text-base" />
        </div>
      </div>
    </section>
  );
}
