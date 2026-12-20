import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export interface INotice {
  id: number;
  community_id: number;
  created_by: number;
  notice_type: string;
  notice_title: string;
  is_important: boolean;
  description: string;
  affected_date: string | null;
  affected_start_time: string | null;
  affected_end_time: string | null;
  location: string | null;
  reason: string | null;
  target_phases: string[] | null;
  attachment: string | null;
  created_at: string;
  updated_at: string;
}

export interface IGetNoticeListArgs {
  community_id: number;
  page?: number;
  per_page?: number;
}

export type IGetNoticeListResponse = IAuthApiResponse<IPaginatedData<INotice>>;

export type IGetNoticeDetailsResponse = IAuthApiResponse<INotice>;
