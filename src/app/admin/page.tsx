import { getShows } from "@/lib/shows";
import { AdminDashboard } from "./AdminDashboard";

// Authenticated, always-live data — never statically prerender this page.
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const shows = await getShows();
  return <AdminDashboard initialShows={shows} />;
}
