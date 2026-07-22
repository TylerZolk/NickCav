export type SocialPlatform = "instagram" | "tiktok" | "soundcloud";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
  label: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: "s1",
    platform: "instagram",
    url: "https://www.instagram.com/nick.cav?utm_source=qr",
    label: "INSTAGRAM",
  },
  {
    id: "s2",
    platform: "tiktok",
    url: "https://www.tiktok.com/@nick.cav?_r=1&_t=ZT-98EJjov0igX",
    label: "TIKTOK",
  },
  {
    id: "s3",
    platform: "soundcloud",
    url: "https://on.soundcloud.com/9KUuagtZdFne2Ox79L",
    label: "SOUNDCLOUD",
  },
];
