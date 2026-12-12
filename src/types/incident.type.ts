import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export type TIncidentStatus = "pending" | "in_progress" | "completed";

export type TIncidentPriority = "low" | "medium" | "high" | "critical";

export type TIncidentTab = "all" | TIncidentStatus;

export type IIncidentCounts = Record<"all" | TIncidentStatus, number>;

export interface IIncidentLog {
  id: number;
  title: string;
  subtitle: string | null;
  occurred_at: string;
}

export interface IIncidentReport {
  id: number;
  classification: string;
  category: string;
  details: string;
  location_details: string;
  attachments: string[] | null;
  status: string;
  created_at: string;
  updated_at: string;
  logs?: IIncidentLog[];
}

export interface IGetIncidentListArgs {
  page?: number;
  per_page?: number;
  status?: TIncidentStatus;
  search?: string;
}

export type IGetIncidentListResponse = IAuthApiResponse<{
  counts: IIncidentCounts;
  reports: IPaginatedData<IIncidentReport>;
}>;

export type IGetIncidentDetailsResponse = IAuthApiResponse<IIncidentReport>;
