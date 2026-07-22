import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatShowDate(iso: string) {
  const date = new Date(`${iso}T12:00:00`);
  return {
    day: date.toLocaleDateString("en-US", { day: "2-digit" }),
    month: date.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    weekday: date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
    full: date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
  };
}

/** Deterministic string hash — used to derive stable "random" values (waveform bars,
 * cover-art accents) from a seed string, so server/client render identically. */
export function hashString(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function seededValues(seed: string, count: number, min: number, max: number): number[] {
  const base = hashString(seed);
  return Array.from({ length: count }, (_, i) => {
    const n = Math.sin(base + i * 12.9898) * 43758.5453;
    const frac = n - Math.floor(n);
    // Rounded to 2dp so the value is stable through Motion's own style
    // normalization — an unrounded float caused a client/server hydration
    // mismatch (SSR renders full precision, Motion re-serializes to 4dp).
    return Math.round((min + frac * (max - min)) * 100) / 100;
  });
}
