import Image from "next/image";
import type { GalleryItem as GalleryItemData } from "@/data/gallery";
import { cn } from "@/lib/utils";

const sizeClasses: Record<GalleryItemData["sizeHint"], string> = {
  sm: "w-[55vw] sm:w-[220px]",
  md: "w-[70vw] sm:w-[320px]",
  lg: "w-[85vw] sm:w-[440px]",
};

export function GalleryItem({
  item,
  rotate,
  className,
}: {
  item: GalleryItemData;
  rotate: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative shrink-0 select-none overflow-hidden bg-ink-2 shadow-2xl shadow-black/60",
        sizeClasses[item.sizeHint],
        item.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]",
        className
      )}
      style={{ rotate: `${rotate}deg` }}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 640px) 80vw, 440px"
        className="pointer-events-none object-cover"
        draggable={false}
      />
      {item.caption && (
        <p className="text-tag absolute bottom-3 left-3 z-10 text-[10px] text-bone/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
          {item.caption}
        </p>
      )}
    </div>
  );
}
