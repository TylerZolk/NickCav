"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState("");
  const [atPageEnd, setAtPageEnd] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  // The last section can be too short to ever reach the observer's mid-screen
  // band, so being scrolled to the very bottom counts as being in it.
  useEffect(() => {
    const update = () => {
      const { scrollHeight } = document.documentElement;
      setAtPageEnd(window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return atPageEnd ? (sectionIds.at(-1) ?? activeId) : activeId;
}
