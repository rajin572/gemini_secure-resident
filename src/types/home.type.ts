import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export type RecentActivityCategory =
  | "emergency"
  | "visitor"
  | "maintenance"
  | "vehicle"
  | "household";

export interface IRecentActivity {
  id: number;
  user_id: number;
  category: RecentActivityCategory | (string & {});
  title: string;
  subtitle: string | null;
  reference_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface IGetRecentActivitiesArgs {
  page?: number;
  per_page?: number;
}

export type IGetRecentActivitiesResponse = IAuthApiResponse<
  IPaginatedData<IRecentActivity>
>;

export interface IPanicAlert {
  id: number;
  alert_code: string;
  community_id: number;
  resident_id: number;
  guard_id?: number | null;
  user_id: number;
  lot_number: string;
  latitude: number | null;
  longitude: number | null;
  status: string;
  responding_officer?: string | null;
  patrol_unit?: string | null;
  patrol_phone?: string | null;
  eta_minutes?: number | null;
  is_audio_streaming: boolean;
  is_audio_muted: boolean;
  audio_channel: string;
  triggered_at: string;
  dispatched_at?: string | null;
  resolved_at?: string | null;
  cancelled_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface IPanicAgoraSession {
  app_id: string;
  channel_name: string;
  uid: number;
  token: string;
  role: string;
}

export interface IPanicCoordinates {
  latitude: number;
  longitude: number;
}

export type ITriggerPanicAlertResponse = IAuthApiResponse<{
  alert: IPanicAlert;
  agora: IPanicAgoraSession;
}>;

export type IUpdatePanicTelemetryResponse = IAuthApiResponse<IPanicAlert>;
