export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string; // relative to /public
  alt: string;
  orientation: "portrait" | "landscape" | "square";
  sizeHint: "sm" | "md" | "lg";
  rotationDeg?: number;
  caption?: string;
}

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    type: "image",
    src: "/images/gallery/gallery-01.jpg",
    alt: "NICK CAV mid-set, close on the decks under green and red bar lighting",
    orientation: "landscape",
    sizeHint: "lg",
    rotationDeg: -2,
    caption: "SET BREAK — LOCAL BAR RUN",
  },
  {
    id: "g2",
    type: "image",
    src: "/images/gallery/gallery-09.jpg",
    alt: "NICK CAV hugging a teammate onstage, Red Bull Turn It Up winner banner behind them",
    orientation: "landscape",
    sizeHint: "md",
    rotationDeg: 3,
    caption: "RED BULL TURN IT UP — WINNER",
  },
  {
    id: "g3",
    type: "image",
    src: "/images/gallery/gallery-06.jpg",
    alt: "Fisheye shot from the DJ booth over the crowd, Red Bull Turn It Up jersey",
    orientation: "square",
    sizeHint: "md",
    rotationDeg: -3,
  },
  {
    id: "g4",
    type: "image",
    src: "/images/gallery/gallery-04.jpg",
    alt: "Two DJs at the booth, arm raised, facing a packed room under blue haze",
    orientation: "landscape",
    sizeHint: "lg",
    rotationDeg: 2,
  },
  {
    id: "g5",
    type: "image",
    src: "/images/gallery/gallery-05.jpg",
    alt: "Daytime tailgate DJ set, packed crowd under a tent",
    orientation: "landscape",
    sizeHint: "sm",
    rotationDeg: 4,
    caption: "GAMEDAY",
  },
  {
    id: "g6",
    type: "image",
    src: "/images/gallery/gallery-08.jpg",
    alt: "Portrait, smiling and pointing at the camera under blue and yellow club lighting",
    orientation: "portrait",
    sizeHint: "md",
    rotationDeg: -4,
  },
  {
    id: "g7",
    type: "image",
    src: "/images/gallery/gallery-02.jpg",
    alt: "Packed indoor crowd under string lights during a club set",
    orientation: "landscape",
    sizeHint: "md",
    rotationDeg: 3,
    caption: "TLC TUESDAYS — INDOOR",
  },
  {
    id: "g8",
    type: "image",
    src: "/images/gallery/gallery-07.jpg",
    alt: "Pool deck set, pointing at the camera, daytime",
    orientation: "landscape",
    sizeHint: "sm",
    rotationDeg: -2,
  },
  {
    id: "g9",
    type: "image",
    src: "/images/gallery/gallery-03.jpg",
    alt: "Outdoor stage, crowd hands up under string lights and trees",
    orientation: "landscape",
    sizeHint: "md",
    rotationDeg: -3,
    caption: "TLC TUESDAYS — OUTDOOR",
  },
  {
    id: "g10",
    type: "image",
    src: "/images/gallery/gallery-10.jpg",
    alt: "Backstage, pointing at the camera after a set",
    orientation: "landscape",
    sizeHint: "sm",
    rotationDeg: 4,
    caption: "AFTER THE SET",
  },
];
