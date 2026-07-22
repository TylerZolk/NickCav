export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SiteCopy {
  artistName: string;
  tagline: string;
  baseCity: string;
  navItems: NavItem[];
  aboutBio: string;
  aboutHighlights: string[];
  nextShowId: string; // references a TourDate.id
}

// Placeholder copy — replace bio, city, and highlights with the real details.
export const site: SiteCopy = {
  artistName: "CAV",
  tagline: "DJ / PRODUCER",
  baseCity: "BASED IN COLUMBIA, SC",
  navItems: [
    { id: "tour", label: "UPCOMING SHOWS", href: "#tour" },
    { id: "music", label: "MUSIC", href: "#music" },
    { id: "media", label: "MEDIA", href: "#media" },
    { id: "about", label: "ABOUT", href: "#about" },
    { id: "contact", label: "CONTACT", href: "#contact" },
  ],
  aboutBio:
    "CAV builds sets like blackouts — full-room, low-end-first, no soft landings. Cut his teeth on Columbia bar nights and campus stages, now carrying that same intensity to club shows and weekly residencies across the Southeast. Recent output leans into distorted bass design and vocal chops pulled from analog tape.",
  aboutHighlights: [
    "Red Bull Turn It Up — Champion",
    "TLC Tuesdays",
    "University of South Carolina",
  ],
  nextShowId: "t1",
};
