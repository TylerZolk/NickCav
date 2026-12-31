/** Sections printed on the back of the card. The id doubles as the URL hash. */
export const sections = [
  { id: "shows", label: "Shows" },
  { id: "music", label: "Music" },
  { id: "media", label: "Media" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

// The agency is made up on purpose: the card should look official without
// copying any real government's ID.
export const idCard = {
  agency: "Department of Low End",
  title: "DJ License",
  lastName: "Cav",
  firstName: "Nick",
  handle: "@nick.cav",
  class: "DJ / Producer",
  home: "Columbia, SC",
  endorsement: "Red Bull Turn It Up Champion",
  restriction: "No soft landings",
  notice: "Artist card. Not valid as government identification.",
  machineLine: "CAV<<NICK<<<<DJ<PRODUCER<<<<COLUMBIA<SC<<<<<<<<<<<<",
};
