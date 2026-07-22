"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { LogoMark } from "@/components/ui/LogoMark";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(site.navItems.map((item) => item.id));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="relative h-8 w-16 sm:h-9 sm:w-20">
          <LogoMark className="h-full w-full" priority />
        </a>

        <nav className="hidden items-center gap-1 border border-bone/15 bg-ink/70 px-1 py-1 backdrop-blur-sm md:flex">
          {site.navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={cn(
                "text-tag px-4 py-2 text-[11px] transition-colors",
                activeId === item.id ? "bg-acid text-ink" : "text-bone-dim hover:text-bone"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="text-tag border border-bone/25 px-4 py-2 text-[11px] text-bone md:hidden"
        >
          MENU
        </button>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} activeId={activeId} />
    </>
  );
}
