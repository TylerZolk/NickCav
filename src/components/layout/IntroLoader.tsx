"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

const SESSION_KEY = "cav-intro-seen";

/** One-time (per session) loading moment: the chrome wordmark flickers/locks
 * into focus before the hero settles.
 *
 * Reads `matchMedia` directly (once, on mount) rather than via the shared
 * `useReducedMotionSafe` hook: that hook is backed by `useSyncExternalStore`,
 * which deliberately renders the SSR-safe snapshot on the client's first pass
 * and only resyncs to the true value on a later render. That's correct for
 * hydration safety, but it means this mount-only effect could still fire with
 * a stale "not reduced" value in the same tick a corrected re-render arrives —
 * a real race that left the loader stuck visible. A direct, one-time read
 * sidesteps that ordering issue entirely for this one-shot gate. */
export function IntroLoader() {
  // Starts false on both server and client so there's no hydration mismatch;
  // the effect below is the one place sessionStorage/matchMedia can be read,
  // so the initial synchronous setState here is a deliberate, SSR-safe
  // exception to the "no setState in effect body" guideline.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time reveal gated by matchMedia/sessionStorage, neither readable during SSR/first paint.
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(SESSION_KEY, "1");
    }, 1300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="relative aspect-[16/9] w-[50vw] max-w-[420px]"
            initial={{ opacity: 0, scale: 1.15, filter: "blur(10px)" }}
            animate={{
              opacity: [0, 1, 0.35, 1, 0.55, 1],
              scale: 1,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.9,
              times: [0, 0.25, 0.4, 0.55, 0.7, 1],
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Image
              src="/images/logo/cav-logo-chrome.png"
              alt="CAV"
              fill
              priority
              sizes="(max-width: 640px) 50vw, 420px"
              className="object-contain"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
