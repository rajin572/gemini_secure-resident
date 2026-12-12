import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export type MaintenanceStatus =
  | "pending"
  | "in_progress"
  | "completed"
  | "requires_action";

export type MaintenanceTab = "all" | "in_progress" | "completed";

export type MaintenancePriority = "low" | "medium" | "high" | "critical";

export type IMaintenanceCounts = Record<MaintenanceStatus, number>;

export interface IMaintenanceLog {
  id: number;
  maintenance_request_id: number;
  actor_id: number;
  title: string;
  subtitle: string | null;
  occurred_at: string;
  created_at: string;
  updated_at: string;
}

export interface IMaintenanceVendor {
  id: number;
  company_name: string;
  contact_person: string | null;
  phone: string | null;
}

export interface IMaintenanceRequest {
  id: number;
  ticket_number: string;
  community_id: number;
  user_id: number;
  resident_id: number;
  created_by: number;
  vendor_id: number | null;
  category: string;
  issue_title: string;
  description: string;
  priority: MaintenancePriority;
  location_details: string;
  attachments: string[] | null;
  status: MaintenanceStatus;
  created_at: string;
  updated_at: string;
  logs?: IMaintenanceLog[];
  vendor: IMaintenanceVendor | null;
}

export interface IGetMaintenanceListArgs {
  page?: number;
  per_page?: number;
  status?: MaintenanceStatus;
  search?: string;
}

export type IGetMaintenanceListResponse = IAuthApiResponse<{
  counts: IMaintenanceCounts;
  requests: IPaginatedData<IMaintenanceRequest>;
}>;

export type IGetMaintenanceDetailResponse = IAuthApiResponse<IMaintenanceRequest>;
