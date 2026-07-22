export interface Release {
  id: string;
  title: string;
  type: "single" | "ep" | "remix" | "mix";
  releaseDate: string; // ISO
  coverImage?: string; // optional real cover art path relative to /public; falls back to typographic cover
  isFeatured: boolean;
  waveformSeed: string;
  streamingLinks: {
    spotify?: string;
    appleMusic?: string;
    soundcloud?: string;
    youtube?: string;
  };
}

// Only release out right now — SoundCloud only.
export const releases: Release[] = [
  {
    id: "r1",
    title: "UP UP AND AWAY",
    type: "mix",
    releaseDate: "2026-06-20",
    coverImage: "/images/releases/up-up-and-away.jpg",
    isFeatured: true,
    waveformSeed: "up-up-and-away",
    streamingLinks: { soundcloud: "https://soundcloud.com/nickcavmusic/roof-2-6" },
  },
];
