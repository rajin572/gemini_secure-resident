import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export type TMeetingAttendance = "online" | "in_person" | "proxy" | "cancelled";

export interface IMeeting {
  id: number;
  community_id: number;
  meeting_title: string;
  meeting_classification: string;
  meeting_link: string | null;
  meeting_date: string;
  meeting_start: string | null;
  meeting_end: string | null;
  location: string | null;
  agenda: string[] | null;
  created_at: string;
  updated_at: string;
  online_count: number;
  in_person_count: number;
  proxy_count: number;
  cancelled_count: number;
  has_responded?: boolean;
}

export interface IGetMeetingListArgs {
  community_id: number;
  page?: number;
  per_page?: number;
}

export type IGetMeetingListResponse = IAuthApiResponse<IPaginatedData<IMeeting>>;

export type IGetMeetingDetailsResponse = IAuthApiResponse<IMeeting>;
