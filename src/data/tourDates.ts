export interface TourDate {
  id: string;
  date: string; // ISO 'YYYY-MM-DD'
  city: string;
  venue: string;
  supportingActs?: string[];
  ticketStatus: "on-sale" | "sold-out" | "coming-soon";
  ticketUrl?: string;
  category: "festival" | "headline" | "both" | "support";
}
