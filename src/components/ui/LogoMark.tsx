import Image from "next/image";
import { cn } from "@/lib/utils";

/** The "NICK CAV" gaffer-tape wordmark. The PNG has real alpha and is trimmed
 * to the tape's edges, so it renders with normal blending on any background
 * (a `screen` blend would erase the black marker ink). The aspect ratio is
 * baked in here — callers only set a width.
 *
 * `sizes` MUST reflect this instance's actual rendered width, not a shared
 * guess — Next/Image uses it to pick which generated width to serve, so a
 * small default here made a full-width hero logo blurry (it was being served
 * at ~200px and upscaled by the browser). Pass an accurate value per usage. */
export function LogoMark({
  className,
  preload,
  sizes = "(max-width: 640px) 120px, 156px",
}: {
  className?: string;
  preload?: boolean;
  sizes?: string;
}) {
  return (
    <span className={cn("relative block aspect-[888/205]", className)}>
      <Image
        src="/images/logo/nick-cav-tape.png"
        alt="Nick Cav"
        fill
        preload={preload}
        className="object-contain"
        sizes={sizes}
      />
    </span>
  );
}
