import { useMotionPrefs } from "@/lib/motion-prefs";

/** Behavioral reduced-motion flag, sourced from the app-wide MotionPrefsProvider. */
export function useReducedMotionSafe() {
  return useMotionPrefs();
}
