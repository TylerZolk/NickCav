"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Subscribes to a media query via useSyncExternalStore — the idiomatic way to
 * read external browser state without a setState-in-effect cascade, and with a
 * safe, deterministic server snapshot (false) to avoid hydration mismatches. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    [query]
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  const getServerSnapshot = useCallback(() => false, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
