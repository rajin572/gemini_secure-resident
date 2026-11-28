import { IMeta } from "./common.type";

export type MaintenanceStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "REQUIRES_ACTION";

export type MaintenanceTab =
  | "all"
  | "in-progress"
  | "completed"
  | "requires-action";

export type MaintenancePriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface IMaintenanceSummary {
  pending: number;
  inProgress: number;
  completed: number;
  requiresAction: number;
}

export interface IMaintenanceTimelineEvent {
  _id: string;
  title: string;
  description: string;
  actor: string;
  occurredAt: string;
}

export interface IMaintenanceTicket {
  _id: string;
  ticketCode: string;
  title: string;
  category: string;
  location: string;
  communityName: string;
  description: string;
  status: MaintenanceStatus;
  priority: MaintenancePriority;
  reportedAt: string;
  timeline: IMaintenanceTimelineEvent[];
}

export interface ICreateMaintenanceData {
  category: string;
  title: string;
  description: string;
  priority: MaintenancePriority;
  location: string;
}

export interface IGetMaintenanceListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IMaintenanceTicket[];
    meta: IMeta;
    summary: IMaintenanceSummary;
  };
}

export interface IGetMaintenanceDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IMaintenanceTicket;
}
