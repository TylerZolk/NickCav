import { FeaturedRelease } from "./FeaturedRelease";

export function MusicSection() {
  return (
    <section id="music" className="w-full bg-ink px-4 py-24 sm:px-6 lg:px-10">
      <h2 className="text-display text-[14vw] leading-[0.85] text-bone sm:text-[8vw] lg:text-[5vw]">
        MUSIC
      </h2>

      <div className="mt-12">
        <FeaturedRelease />
      </div>
    </section>
  );
}
