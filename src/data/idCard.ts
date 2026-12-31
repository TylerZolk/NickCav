/** Sections printed on the back of the card. The id doubles as the URL hash. */
export const sections = [
  { id: "shows", label: "Shows" },
  { id: "music", label: "Music" },
  { id: "media", label: "Media" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

// A parody in the style of a Pennsylvania license, not a replica. Keep it that way:
// the state name is set in an off-the-shelf script font, the background is original
// artwork, and there is no state logo, coat of arms, state outline, gold star, birth
// date or license number. Keep the notice printed at the bottom of both sides.
export const idCard = {
  state: "Pennsylvania",
  website: "NickCav.com",
  city: "Columbia, SC",
  title: "Driver's License",
  lastName: "Cav",
  firstName: "Nick",
  handle: "@nick.cav",
  class: "DJ / Producer",
  endorsements: "None",
  restrictions: "None",
  // Newest upload on soundcloud.com/nickcavmusic. Update by hand when a new one goes up.
  latestTrack: {
    title: "Dead and Gone",
    credit: "Remix with GELLI",
    url: "https://soundcloud.com/nickcavmusic/t-i-justin-timberlake-dead-1",
  },
  notice: "Parody artist card. Not issued by Pennsylvania. Not valid identification.",
  machineLine: "CAV<<NICK<<<<DJ<PRODUCER<<<<PENNSYLVANIA<<<<<<<<<<<",
};
