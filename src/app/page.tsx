import type { Viewport } from "next";
import { IdSite } from "@/components/id/IdSite";
import { getShows } from "@/lib/shows";

export const revalidate = 3600;

export const viewport: Viewport = { themeColor: "#3f78a8" };

export default async function Home() {
  // Compare against the date on the East Coast, so tonight's show stays listed.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
  const shows = (await getShows()).filter((show) => show.date >= today);

  return <IdSite shows={shows} />;
}
