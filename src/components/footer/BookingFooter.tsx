import { socialLinks } from "@/data/social";
import { site } from "@/data/site";

export function BookingFooter() {
  return (
    <footer id="contact" className="relative w-full bg-ink px-4 pb-10 pt-24 sm:px-6 lg:px-10">
      <p className="text-display text-balance text-[10vw] leading-[0.9] text-bone sm:text-[6vw] lg:text-[4vw]">
        BRING {site.artistName} TO YOUR CITY.
      </p>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
        {socialLinks.map((s) => (
          <a
            key={s.id}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-tag text-xs text-bone-dim hover:text-acid"
          >
            {s.label}
          </a>
        ))}
      </div>

      <p className="text-tag mt-16 text-[10px] text-bone-dim/50">
        © {new Date().getFullYear()} {site.artistName}. ALL RIGHTS RESERVED.
      </p>
    </footer>
  );
}
