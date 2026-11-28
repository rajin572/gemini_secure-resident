import dayjs from "dayjs";
import { IMaintenanceTicket } from "@/types";

export const formatTicketDateTime = (value: string): string =>
  dayjs(value).format("D MMM YYYY, h:mm A");

export const formatTimelineTime = (value: string): string =>
  dayjs(value).format("MMM D, h:mm A");

export const formatTicketMeta = (ticket: IMaintenanceTicket): string =>
  [ticket.category, ticket.location, formatTicketDateTime(ticket.reportedAt)].join(
    " · "
  );

export const formatTicketLocation = (ticket: IMaintenanceTicket): string =>
  `${ticket.location} · ${ticket.communityName}`;
