import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export type VisitorStatus =
  | "expected"
  | "on_site"
  | "departed"
  | "expired"
  | "cancelled";

export type VisitorCategory =
  | "guest"
  | "delivery"
  | "contractor"
  | "taxi_ride"
  | "family"
  | "service";

export type VisitorListTab = "all" | "upcoming" | "active" | "history";

export interface IVisitor {
  id: number;
  user_id: number;
  community_id: number;
  resident_id: number;
  pass_number: string;
  pass_code: string;
  qr_token: string;
  category: VisitorCategory;
  full_name: string;
  phone: string | null;
  avatar: string | null;
  visit_date: string;
  visit_time: string;
  end_date: string;
  end_time: string;
  starts_at: string;
  expires_at: string;
  vehicle_license_plate: string | null;
  notes_for_guard: string | null;
  current_location: string | null;
  status: VisitorStatus;
  checked_in_at: string | null;
  checked_out_at: string | null;
  cancelled_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IVisitorCheckpoint {
  id: number;
  visitor_id: number;
  guard_id: number | null;
  event_type: string;
  title: string;
  subtitle: string | null;
  location_name: string | null;
  occurred_at: string;
  created_at: string;
  updated_at: string;
}

export interface IVisitorDetails extends IVisitor {
  checkpoints?: IVisitorCheckpoint[];
  community?: { id: number; name: string };
}

export interface IVisitorCounts {
  expected: number;
  on_site: number;
  departed: number;
  expired: number;
  upcoming_tab: number;
  active_tab: number;
}

export interface IGetVisitorsArgs {
  page?: number;
  per_page?: number;
  tab?: Exclude<VisitorListTab, "all">;
  search?: string;
}

export type IGetVisitorListResponse = IAuthApiResponse<{
  counts: IVisitorCounts;
  visitors: IPaginatedData<IVisitor>;
}>;

export type IGetVisitorDetailResponse = IAuthApiResponse<IVisitorDetails>;
