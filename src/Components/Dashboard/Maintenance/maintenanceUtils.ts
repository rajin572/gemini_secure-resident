import dayjs from "dayjs";
import { IMaintenanceRequest } from "@/types";

export const formatTicketDateTime = (value: string): string =>
  dayjs(value).format("D MMM YYYY, h:mm A");

export const formatTimelineTime = (value: string): string =>
  dayjs(value).format("MMM D, h:mm A");

export const formatTicketMeta = (ticket: IMaintenanceRequest): string =>
  [
    ticket.category,
    ticket.location_details,
    formatTicketDateTime(ticket.created_at),
  ].join(" · ");

export const formatTicketLocation = (
  ticket: IMaintenanceRequest,
  communityName?: string
): string =>
  [ticket.location_details, communityName].filter(Boolean).join(" · ");
