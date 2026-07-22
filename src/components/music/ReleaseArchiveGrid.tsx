import { releases } from "@/data/releases";
import { ReleaseCard } from "./ReleaseCard";

const archive = releases.filter((r) => !r.isFeatured);

// Hand-tuned spans/offsets for an irregular editorial grid — deliberately not a uniform 3-column layout.
const spanPattern = [
  "sm:col-span-5",
  "sm:col-span-4 sm:mt-10",
  "sm:col-span-3",
  "sm:col-span-4 sm:mt-16",
  "sm:col-span-5 sm:-mt-6",
  "sm:col-span-3 sm:mt-8",
];

export function ReleaseArchiveGrid() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-12 sm:gap-x-6">
      {archive.map((release, i) => (
        <ReleaseCard
          key={release.id}
          release={release}
          className={spanPattern[i % spanPattern.length]}
        />
      ))}
    </div>
  );
}
