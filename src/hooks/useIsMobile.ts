import { useMediaQuery } from "./useMediaQuery";

/** True for touch/coarse-pointer devices — the real signal for whether hover
 * interactions have a pointer to react to at all (not just a width breakpoint). */
export function useIsMobile() {
  return useMediaQuery("(pointer: coarse)");
}
