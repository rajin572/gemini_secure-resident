import { IAuthApiResponse } from "./Auth.type";
import { IPaginatedData } from "./profile.type";

export interface IAmenitySlot {
  slot_name: string;
  start_time: string;
  end_time: string;
  label: string;
  status?: string;
  is_available?: boolean;
}

export interface IAmenity {
  id: number;
  community_id: number;
  created_by: number;
  amenity_image: string | null;
  amenity_name: string;
  amenity_type: string | null;
  category: string | null;
  location: string | null;
  capacity: number;
  operating_hours: string | null;
  operating_days: string | null;
  booking_duration: number;
  advance_booking_limit: number;
  pricing_type: string;
  allow_online_payment: boolean;
  allow_pay_later: boolean;
  pay_by_deadline_hours: number | null;
  unpaid_deadline_action: string | null;
  office_payment_location: string | null;
  office_payment_hours: string | null;
  rental_fee: string;
  security_money: string;
  status: string;
  description: string | null;
  cancellation_rules: string | null;
  rules_and_bylaws: string[] | null;
  included_items_and_gear: string[] | null;
  available_booking_slots: IAmenitySlot[] | null;
  created_at: string;
  updated_at: string;
  selected_date?: string;
}

export interface IAmenityCalendarDay {
  date: string;
  total_slots: number;
  booked_slots: number;
  blocked_slots: number;
  available_slots: number;
  is_fully_booked: boolean;
  status: string;
  block_reason: string | null;
}

export interface IAmenityCalendarOverview {
  amenity_id: number;
  month: string;
  total_slots_per_day: number;
  data: IAmenityCalendarDay[];
}

export interface IAmenityBlockedDate {
  id: number;
  amenity_id: number;
  blocked_date: string;
  slot_name: string | null;
  reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface IAmenityMyCalendarDay {
  date: string;
  has_my_booking: boolean;
  booked_slots: unknown[];
  status: string;
}

export interface IAmenityMyCalendarOverview {
  amenity_id: number;
  month: string;
  data: IAmenityMyCalendarDay[];
}

export interface IAmenityBookingPass {
  id: number;
  amenity_booking_id: number;
  pass_code: string;
  guest_number: number;
  is_used: boolean;
  used_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IAmenityBookingUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
}

export type TAmenityPaymentStatus =
  | "unpaid"
  | "paid"
  | "refunded"
  | "not_applicable";

export interface IAmenityBooking {
  id: number;
  amenity_id: number;
  user_id: number;
  vendor_id: number | null;
  booking_reference: string | null;
  event_title: string;
  booking_date: string;
  slot_name: string;
  start_time: string;
  end_time: string;
  attendees: number;
  lot_number: string | null;
  pricing_type: string;
  payment_method: string | null;
  offline_payment_type: string | null;
  rental_fee: string;
  security_money: string;
  amount_received: string | null;
  payment_status: TAmenityPaymentStatus | string;
  payment_due_at: string | null;
  currency: string;
  payment_intent_id: string | null;
  receipt_no: string | null;
  received_by: string | number | null;
  paid_at: string | null;
  payment_note: string | null;
  transfer_id: string | null;
  booking_status: string;
  created_at: string;
  updated_at: string;
  amenity?: Partial<IAmenity> & Pick<IAmenity, "id" | "amenity_name">;
  user?: IAmenityBookingUser;
  passes?: IAmenityBookingPass[];
}

export type TBookingStatus =
  | "Upcoming"
  | "Payment Pending"
  | "Completed"
  | "Cancelled";

export interface IGetAmenityListArgs {
  community_id: number;
  page?: number;
  per_page?: number;
  status?: string;
}

export interface IGetAmenityDetailsArgs {
  id: number;
  date?: string;
}

export interface IAmenityMonthArgs {
  id: number;
  month: string;
}

export interface IGetAmenityBlockedDatesArgs extends IAmenityMonthArgs {
  per_page?: number;
}

export interface IGetMyAmenityBookingsArgs {
  page?: number;
  per_page?: number;
  search?: string;
  date?: string;
}

export type IGetAmenityListResponse = IAuthApiResponse<IPaginatedData<IAmenity>>;
export type IGetAmenityDetailsResponse = IAuthApiResponse<IAmenity>;
export type IGetAmenityCalendarOverviewResponse =
  IAuthApiResponse<IAmenityCalendarOverview>;
export type IGetAmenityBlockedDatesResponse = IAuthApiResponse<
  IPaginatedData<IAmenityBlockedDate>
>;
export type IGetAmenityMyCalendarResponse =
  IAuthApiResponse<IAmenityMyCalendarOverview>;
export type IGetMyAmenityBookingsResponse = IAuthApiResponse<
  IPaginatedData<IAmenityBooking>
>;
export type IGetAmenityBookingDetailsResponse = IAuthApiResponse<IAmenityBooking>;
export type ICreateAmenityBookingResponse = IAuthApiResponse<
  Partial<IAmenityBooking>
>;
