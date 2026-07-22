"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { gallery } from "@/data/gallery";
import { useIsMobile } from "@/hooks/useIsMobile";
import { GalleryItem } from "./GalleryItem";

export function MediaGallery() {
  const isMobile = useIsMobile();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragLimit, setDragLimit] = useState(0);

  useEffect(() => {
    if (isMobile) return;
    const measure = () => {
      const viewportWidth = viewportRef.current?.offsetWidth ?? 0;
      const trackWidth = trackRef.current?.scrollWidth ?? 0;
      setDragLimit(Math.max(trackWidth - viewportWidth, 0));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [isMobile]);

  return (
    <section id="media" className="w-full overflow-hidden bg-ink py-24">
      <div className="px-4 sm:px-6 lg:px-10">
        <h2 className="text-display text-[14vw] leading-[0.85] text-bone sm:text-[8vw] lg:text-[5vw]">
          MEDIA
        </h2>
        <p className="text-tag mt-2 text-xs text-bone-dim">
          {isMobile ? "SWIPE TO EXPLORE" : "DRAG TO EXPLORE"}
        </p>
      </div>

      <div ref={viewportRef} className="mt-8 w-full">
        {isMobile ? (
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-6">
            {gallery.map((item) => (
              <GalleryItem key={item.id} item={item} rotate={0} className="snap-center" />
            ))}
          </div>
        ) : (
          <motion.div
            ref={trackRef}
            className="flex cursor-grab gap-8 px-10 pb-6 active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: -dragLimit, right: 0 }}
            dragElastic={0.1}
          >
            {gallery.map((item) => (
              <GalleryItem key={item.id} item={item} rotate={item.rotationDeg ?? 0} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
