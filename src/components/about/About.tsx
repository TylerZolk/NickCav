import Image from "next/image";
import { site } from "@/data/site";
import { MaskedText } from "@/components/ui/MaskedText";

export function About() {
  return (
    <section id="about" className="w-full bg-ink px-4 py-24 sm:px-6 lg:px-10">
      <h2 className="text-display text-[14vw] leading-[0.85] text-bone sm:text-[8vw] lg:text-[5vw]">
        ABOUT
      </h2>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-2">
          <Image
            src="/images/press/portrait-1.jpg"
            alt="Portrait of NICK CAV"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-top grayscale-[0.55] contrast-125 brightness-75"
          />
          <div className="absolute inset-0 bg-acid/20 mix-blend-color" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/25" />
          <div className="grain-static opacity-60" />
        </div>

        <div className="flex flex-col justify-center">
          <MaskedText
            as="p"
            className="text-display text-2xl leading-snug text-bone sm:text-3xl lg:text-4xl"
          >
            {site.aboutBio}
          </MaskedText>

          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden bg-ink-2">
            <Image
              src="/images/press/achievement-1.jpg"
              alt="NICK CAV raising the trophy after winning Red Bull Turn It Up"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-[50%_25%]"
            />
          </div>

          <div className="mt-10">
            <p className="text-tag text-xs text-bone-dim">SELECTED VENUES</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {site.aboutHighlights.map((h) => (
                <li key={h} className="text-tag text-sm text-bone">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
