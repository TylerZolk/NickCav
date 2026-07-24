import { sql } from "./db";
import type { TourDate } from "@/data/tourDates";

interface ShowRow {
  id: number;
  date: string | Date;
  city: string;
  venue: string;
  supporting_acts: string[] | null;
  ticket_status: TourDate["ticketStatus"];
  ticket_url: string | null;
  category: TourDate["category"];
}

function toIsoDate(value: string | Date): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return value.slice(0, 10);
}

function mapRow(row: ShowRow): TourDate {
  return {
    id: String(row.id),
    date: toIsoDate(row.date),
    city: row.city,
    venue: row.venue,
    supportingActs: row.supporting_acts ?? undefined,
    ticketStatus: row.ticket_status,
    ticketUrl: row.ticket_url ?? undefined,
    category: row.category,
  };
}

export async function getShows(): Promise<TourDate[]> {
  const rows = (await sql`SELECT * FROM shows ORDER BY date ASC`) as ShowRow[];
  return rows.map(mapRow);
}

/** Earliest show today or later; falls back to the earliest show overall if
 * everything on the calendar has already passed. */
export function getNextUpcomingShow(shows: TourDate[]): TourDate | null {
  if (shows.length === 0) return null;
  const todayIso = new Date().toISOString().slice(0, 10);
  const upcoming = shows.filter((s) => s.date >= todayIso).sort((a, b) => a.date.localeCompare(b.date));
  return upcoming[0] ?? shows[0];
}

export type ShowInput = Omit<TourDate, "id">;

export async function createShow(input: ShowInput): Promise<TourDate> {
  const [row] = (await sql`
    INSERT INTO shows (date, city, venue, supporting_acts, ticket_status, ticket_url, category)
    VALUES (${input.date}, ${input.city}, ${input.venue}, ${input.supportingActs ?? null}, ${input.ticketStatus}, ${input.ticketUrl ?? null}, ${input.category})
    RETURNING *
  `) as ShowRow[];
  return mapRow(row);
}

export async function updateShow(id: string, input: ShowInput): Promise<TourDate> {
  const [row] = (await sql`
    UPDATE shows
    SET date = ${input.date}, city = ${input.city}, venue = ${input.venue},
        supporting_acts = ${input.supportingActs ?? null}, ticket_status = ${input.ticketStatus},
        ticket_url = ${input.ticketUrl ?? null}, category = ${input.category}
    WHERE id = ${Number(id)}
    RETURNING *
  `) as ShowRow[];
  return mapRow(row);
}

export async function deleteShow(id: string): Promise<void> {
  await sql`DELETE FROM shows WHERE id = ${Number(id)}`;
}

const TICKET_STATUSES = new Set(["on-sale", "sold-out", "coming-soon"]);
const CATEGORIES = new Set(["headline", "festival", "both", "support"]);

/** Validates/normalizes an admin API request body into a ShowInput.
 * Returns `{ error }` instead of throwing so route handlers can turn it
 * straight into a 400 response. */
export function parseShowInput(body: unknown): ShowInput | { error: string } {
  if (typeof body !== "object" || body === null) return { error: "Invalid body." };
  const b = body as Record<string, unknown>;

  if (typeof b.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(b.date)) {
    return { error: "date must be an ISO date string (YYYY-MM-DD)." };
  }
  if (typeof b.city !== "string" || !b.city.trim()) return { error: "city is required." };
  if (typeof b.venue !== "string" || !b.venue.trim()) return { error: "venue is required." };
  if (typeof b.ticketStatus !== "string" || !TICKET_STATUSES.has(b.ticketStatus)) {
    return { error: "ticketStatus must be one of on-sale, sold-out, coming-soon." };
  }
  if (typeof b.category !== "string" || !CATEGORIES.has(b.category)) {
    return { error: "category must be headline, festival, both, or support." };
  }

  const supportingActs = Array.isArray(b.supportingActs)
    ? b.supportingActs.filter((a): a is string => typeof a === "string" && a.trim().length > 0)
    : undefined;

  return {
    date: b.date,
    city: b.city.trim(),
    venue: b.venue.trim(),
    supportingActs: supportingActs && supportingActs.length > 0 ? supportingActs : undefined,
    ticketStatus: b.ticketStatus as ShowInput["ticketStatus"],
    ticketUrl: typeof b.ticketUrl === "string" && b.ticketUrl.trim() ? b.ticketUrl.trim() : undefined,
    category: b.category as ShowInput["category"],
  };
}
