export type TResidentRole = "HomeOwner" | "Tenant";

export type TOtpAction = "verify_email" | "reset_password";

export type TAuthRedirectAction =
  | "redirect_to_login"
  | "redirect_to_verification";

export interface IJwtPayload {
  sub: string;
  role: string;
  user_type: string;
  community_id: number | null;
  exp: number;
  iat: number;
}

export interface IAuthMeta {
  action: TAuthRedirectAction;
  email?: string;
}

export interface IAuthApiResponse<T = unknown> {
  success: boolean;
  status_code: number;
  message: string;
  data?: T;
  meta?: IAuthMeta;
}

export interface IAuthRole {
  id: number;
  name: string;
  permissions: string[];
  created_by: number | null;
  created_at: string;
  updated_at: string;
}

export interface IAuthUser {
  id: number;
  role_id: number;
  community_id: number | null;
  created_by: number | null;
  user_type: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  latitude: string | null;
  longitude: string | null;
  status: string;
  suspended_until: string | null;
  suspension_reason: string | null;
  email_verified_at: string | null;
  stripe_account_id: string | null;
  is_autopay_enabled: boolean;
  created_ip: string | null;
  pass_code: string | null;
  last_login_at: string | null;
  last_login_ip: string | null;
  created_at: string;
  updated_at: string;
  role: IAuthRole;
}

export interface ICommunityOption {
  id: number;
  name: string;
  /** The phases of this community; the Phase dropdown shows only these. */
  phases: string[];
  active_gatehouses: string[];
}

export interface IResidentCommunity {
  id: number;
  name: string;
}

export interface IResidentInfo {
  id: number;
  user_id: number;
  community_id: number;
  resident_type: TResidentRole;
  phase: string;
  lot_number: string;
  street: string;
  identities: string | string[];
  monthly_due_amount: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
  community?: IResidentCommunity;
}

export interface IMeUser extends IAuthUser {
  resident?: IResidentInfo | null;
}

export interface IAuthTokenData {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: IAuthUser;
}

export interface IRegistrationData extends Partial<IAuthUser> {
  resident: IResidentInfo;
}

export interface IResetTokenData {
  reset_token: string;
  email: string;
}

export interface ISignInRequest {
  email: string;
  password: string;
}

export interface IForgetPasswordRequest {
  email: string;
}

export interface IOtpVerifyRequest {
  email: string;
  otp: string;
  action: TOtpAction;
}

export interface IResetPasswordRequest {
  email: string;
  password: string;
  password_confirmation: string;
  reset_token: string;
}

export interface IChangePasswordRequest {
  current_password: string;
  password: string;
  password_confirmation: string;
}
