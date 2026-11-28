export type TResidentRole = "HOMEOWNER" | "TENANT";

export type TActivationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface IJwtPayload {
  userId: string;
  role: string;
  fullName: string;
  profileImage: string | null;
  email: string;
  phone: string;
}

export interface IAuthApiResponse<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export interface ISignInRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface ISignInResponseData {
  accessToken: string;
  refreshToken?: string;
  user: IJwtPayload;
}

export interface IForgetPasswordRequest {
  email: string;
}

export interface IForgetPasswordResponseData {
  forgetToken: string;
}

export interface IOtpVerifyRequest {
  otp: string;
  email?: string;
}

export interface IResendOtpRequest {
  purpose: "forget-password" | "account-activation";
  email?: string;
}

export interface IResetPasswordRequest {
  newPassword: string;
  confirmPassword: string;
}

export interface IChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface IAccountActivationPayload {
  communityName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: TResidentRole;
  phase: string;
  lotNumber: string;
  streetName: string;
  password: string;
  confirmPassword: string;
  agreeCovenants: boolean;
  enableGpsTelemetry: boolean;
}

export interface IAccountActivationResponseData {
  activationToken: string;
  email: string;
  status: TActivationStatus;
}

export interface IActivationStatusData {
  _id: string;
  email: string;
  status: TActivationStatus;
  lastCheckedAt: string;
  communityName: string;
  phase: string;
  lotNumber: string;
}

export interface IUpdateActivationUnitRequest {
  phase: string;
  lotNumber: string;
  streetName: string;
}
