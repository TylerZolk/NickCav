"use client";

import { AnimatePresence, motion } from "motion/react";
import { site } from "@/data/site";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/lib/utils";

export function MobileMenu({
  isOpen,
  onClose,
  activeId,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeId: string;
}) {
  useLockBodyScroll(isOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[150] flex flex-col bg-ink"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <span className="text-tag text-[11px] text-bone-dim">{site.artistName}</span>
            <button
              type="button"
              onClick={onClose}
              className="text-tag border border-bone/25 px-4 py-2 text-[11px] text-bone"
            >
              CLOSE
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 px-6 pb-20">
            {site.navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "text-display border-b border-bone/10 py-3 text-[13vw] leading-none",
                  activeId === item.id ? "text-acid" : "text-bone"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
