export type TCommunityTab =
  | "all"
  | "amenities"
  | "notices"
  | "voting"
  | "incidents"
  | "meetings"
  | "bylaws";

export type TAmenitySubTab = "all" | "bookings" | "calendar";

export interface ICommunityHubSummary {
  ballotCount: number;
  noticesCount: number;
  incidentsCount: number;
  meetingsCount: number;
  bylawsCount: number;
  lotLabel: string;
}
