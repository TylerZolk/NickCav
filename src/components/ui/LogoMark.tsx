import Image from "next/image";
import { cn } from "@/lib/utils";

/** The chrome wordmark PNG has a white background — `mix-blend-mode: screen`
 * drops that out cleanly against a near-black parent. If this mark is ever
 * placed on a lighter background, re-check contrast (screen blend assumes ink).
 *
 * `sizes` MUST reflect this instance's actual rendered width, not a shared
 * guess — Next/Image uses it to pick which generated width to serve, so a
 * small default here made a full-width hero logo blurry (it was being served
 * at ~200px and upscaled by the browser). Pass an accurate value per usage. */
export function LogoMark({
  className,
  priority,
  sizes = "(max-width: 768px) 120px, 200px",
}: {
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <span className={cn("relative block", className)}>
      <Image
        src="/images/logo/cav-logo-chrome.png"
        alt="CAV"
        fill
        priority={priority}
        className="object-contain mix-blend-screen"
        sizes={sizes}
      />
    </span>
  );
}
