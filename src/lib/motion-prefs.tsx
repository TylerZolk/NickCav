"use client";

import { createContext, useContext } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const MotionPrefsContext = createContext(false);

export function MotionPrefsProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <MotionPrefsContext.Provider value={prefersReducedMotion}>
      {children}
    </MotionPrefsContext.Provider>
  );
}

export function useMotionPrefs() {
  return useContext(MotionPrefsContext);
}
