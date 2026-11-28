export type FamilyRelation =
  | "Spouse"
  | "Son"
  | "Daughter"
  | "Child"
  | "Father"
  | "Mother"
  | "Sibling"
  | "Other";

export type ContactRelation = FamilyRelation | "Friend";

export type PanicHoldSeconds = 1.5 | 2.5 | 3.5 | 5;

export type DisplayCurrency = "JMD" | "USD";

export type HelpContactTone = "primary" | "danger" | "dark";

export interface IResidentProfile {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  roleLabel: string;
  communityName: string;
  phaseLabel: string;
  lotLabel: string;
  avatarUrl?: string;
  householdCount: number;
  vehicleCount: number;
  emergencyContactCount: number;
}

export interface IFamilyMember {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  relation: FamilyRelation;
  avatarUrl?: string;
}

export interface IResidentVehicle {
  _id: string;
  vehicleType: string;
  licensePlate: string;
  model: string;
  color: string;
  imageUrl?: string;
}

export interface IEmergencyContact {
  _id: string;
  firstName: string;
  lastName: string;
  relation: ContactRelation;
  phone: string;
  email?: string;
  avatarUrl?: string;
}

export interface IAppSettings {
  biometricEnabled: boolean;
  panicHoldSeconds: PanicHoldSeconds;
  currency: DisplayCurrency;
  offlineSyncEnabled: boolean;
  lastSyncLabel: string;
}

export interface IHelpContact {
  _id: string;
  title: string;
  description: string;
  phone: string;
  actionLabel: string;
  tone: HelpContactTone;
}

export interface IFaqItem {
  _id: string;
  question: string;
  answer: string;
}

export interface IHelpCenterData {
  contacts: IHelpContact[];
  faqs: IFaqItem[];
}

export interface IUpdateProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  communityName: string;
  phaseLabel: string;
  lotLabel: string;
}

export interface IFamilyMemberData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password?: string;
  relation: FamilyRelation;
}

export interface IVehicleData {
  vehicleType: string;
  licensePlate: string;
  model: string;
  color: string;
}

export interface IEmergencyContactData {
  firstName: string;
  lastName: string;
  relation: ContactRelation;
  phone: string;
  email?: string;
}

export interface IUpdateAppSettingsPayload {
  biometricEnabled?: boolean;
  panicHoldSeconds?: PanicHoldSeconds;
  currency?: DisplayCurrency;
  offlineSyncEnabled?: boolean;
}

interface IApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export type IGetProfileResponse = IApiResponse<IResidentProfile>;
export type IGetFamilyMembersResponse = IApiResponse<IFamilyMember[]>;
export type IGetFamilyMemberResponse = IApiResponse<IFamilyMember>;
export type IGetVehiclesResponse = IApiResponse<IResidentVehicle[]>;
export type IGetVehicleResponse = IApiResponse<IResidentVehicle>;
export type IGetEmergencyContactsResponse = IApiResponse<IEmergencyContact[]>;
export type IGetEmergencyContactResponse = IApiResponse<IEmergencyContact>;
export type IGetAppSettingsResponse = IApiResponse<IAppSettings>;
export type IGetHelpCenterResponse = IApiResponse<IHelpCenterData>;
