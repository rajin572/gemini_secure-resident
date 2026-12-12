import { IAuthApiResponse } from "./Auth.type";

export type PanicHoldSeconds = 1.5 | 2.5 | 3.5 | 5;

export type HelpContactTone = "primary" | "danger" | "dark";

export interface IHelpContact {
  id: string;
  title: string;
  description: string;
  phone: string;
  actionLabel: string;
  tone: HelpContactTone;
}

export interface IPaginatedData<T> {
  current_page: number;
  data: T[];
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
}

export interface IProfileListArgs {
  resident_id: number;
  page?: number;
  per_page?: number;
}

export interface IHouseholdUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  created_at: string;
  role_id?: number;
}

export interface IResidentHouseholdMember {
  id: number;
  resident_id: number;
  user_id: number;
  household_type: string;
  created_at: string;
  updated_at: string;
  user: IHouseholdUser;
}

export interface IVehicle {
  id: number;
  resident_id: number;
  license_plate: string;
  make_and_model: string;
  color: string;
  vehicle_type: string;
  attachment: string | null;
  created_at: string;
  updated_at: string;
}

export interface IEmergencyContact {
  id: number;
  resident_id: number;
  avatar: string | null;
  first_name: string;
  last_name: string | null;
  phone_number: string;
  relationship: string;
  created_at: string;
  updated_at: string;
}

export interface IFaq {
  id: number;
  question: string;
  answer: string;
  created_at: string;
  updated_at: string;
}

export type IGetResidentHouseholdListResponse = IAuthApiResponse<IPaginatedData<IResidentHouseholdMember>>;
export type IGetResidentHouseholdDetailsResponse = IAuthApiResponse<IResidentHouseholdMember>;
export type IGetVehicleListResponse = IAuthApiResponse<IPaginatedData<IVehicle>>;
export type IGetVehicleDetailsResponse = IAuthApiResponse<IVehicle>;
export type IGetEmergencyContactListResponse = IAuthApiResponse<IPaginatedData<IEmergencyContact>>;
export type IGetEmergencyContactDetailsResponse = IAuthApiResponse<IEmergencyContact>;
export type IGetFaqsResponse = IAuthApiResponse<IFaq[]>;
