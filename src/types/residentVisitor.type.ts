import { IMeta } from "./common.type";

export type VisitorStatus = "ON_SITE" | "UPCOMING" | "DEPARTED" | "EXPIRED";

export type VisitorCategory =
  | "GUEST"
  | "DELIVERY"
  | "CONTRACTOR"
  | "TAXI"
  | "FAMILY"
  | "SERVICE";

export type VisitorListTab = "all" | "upcoming" | "active" | "history";

export interface IVisitor {
  _id: string;
  passId: string;
  fullName: string;
  mobile?: string;
  category: VisitorCategory;
  subCategory?: string;
  purpose: string;
  vehicleModel?: string;
  licensePlate?: string;
  startAt: string;
  endAt: string;
  status: VisitorStatus;
  gatePasscode: string;
  qrPayload: string;
  notes?: string;
}

export interface IVisitorSummary {
  expected: number;
  onSite: number;
  departed: number;
  expired: number;
}

export interface IVisitorTimelineEvent {
  _id: string;
  title: string;
  description: string;
  timeLabel: string;
}

export interface IVisitorTracking {
  communityName: string;
  visitor: IVisitor;
  events: IVisitorTimelineEvent[];
}

export interface ICreateVisitorPayload {
  category: VisitorCategory;
  fullName: string;
  mobile?: string;
  startAt: string;
  endAt: string;
  licensePlate?: string;
  notes?: string;
}

export interface IGetVisitorListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IVisitor[];
    meta: IMeta;
    summary: IVisitorSummary;
  };
}

export interface IGetVisitorDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IVisitor;
}

export interface IGetVisitorTrackingResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IVisitorTracking;
}
