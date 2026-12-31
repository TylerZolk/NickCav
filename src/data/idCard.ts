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
// no state script logo, coat of arms, state outline or gold star, no birth date or
// license number, and keep the notice and the PARODY mark on the photo.
export const idCard = {
  state: "Pennsylvania",
  title: "Driver's License",
  lastName: "Cav",
  firstName: "Nick",
  handle: "@nick.cav",
  class: "DJ / Producer",
  home: "Columbia, SC",
  endorsement: "Red Bull Turn It Up Champion",
  restriction: "No soft landings",
  notice: "Parody artist card. Not issued by Pennsylvania. Not valid identification.",
  machineLine: "CAV<<NICK<<<<DJ<PRODUCER<<<<COLUMBIA<SC<<<<<<<<<<<<",
};
