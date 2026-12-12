import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export type TNotificationKind =
  | "notice"
  | "visitor"
  | "amenity"
  | "dues"
  | "security"
  | "emergency"
  | "maintenance";

export type TNotificationByTypeFilter =
  | "notice"
  | "visitor"
  | "amenity"
  | "dues"
  | "security"
  | "unread";

export interface INotificationPayload {
  title: string;
  body: string;
  type: TNotificationKind | (string & {});
  data?: Record<string, string | number | null>;
}

export interface INotification {
  id: string;
  type: string;
  notifiable_type: string;
  notifiable_id: number;
  data: INotificationPayload;
  read_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface INotificationCounts {
  all: number;
  unread: number;
  notices: number;
  visitors: number;
  amenities: number;
  dues: number;
  security: number;
}

export interface IGetNotificationsArgs {
  page?: number;
  per_page?: number;
}

export interface IGetNotificationsByTypeArgs extends IGetNotificationsArgs {
  type: TNotificationByTypeFilter;
}

export type IGetNotificationsResponse = IAuthApiResponse<
  IPaginatedData<INotification>
>;

export type IGetNotificationsByTypeResponse = IAuthApiResponse<{
  counts: INotificationCounts;
  notifications: IPaginatedData<INotification>;
}>;

export type IGetUnreadNotificationCountResponse = IAuthApiResponse<{
  unread_count: number | string;
}>;
