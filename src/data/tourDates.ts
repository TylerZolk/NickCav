export interface TourDate {
  id: string;
  date: string; // ISO 'YYYY-MM-DD'
  city: string;
  venue: string;
  supportingActs?: string[];
  ticketStatus: "on-sale" | "sold-out" | "coming-soon";
  ticketUrl?: string;
  category: "festival" | "headline";
}

export const tourDates: TourDate[] = [
  {
    id: "t1",
    date: "2026-08-15",
    city: "Charleston, SC",
    venue: "TRIO",
    ticketStatus: "coming-soon",
    category: "headline",
  },
  {
    id: "t2",
    date: "2026-08-18",
    city: "Columbia, SC",
    venue: "TLC — Weekly Residency (Every Tuesday)",
    ticketStatus: "coming-soon",
    category: "headline",
  },
];
