import {
  IActivationStatusData,
  IAccountActivationResponseData,
  IAuthApiResponse,
  IChangePasswordRequest,
  IForgetPasswordRequest,
  IForgetPasswordResponseData,
  IOtpVerifyRequest,
  IResendOtpRequest,
  IResetPasswordRequest,
  ISignInRequest,
  ISignInResponseData,
  IUpdateActivationUnitRequest,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const auth_url = "/auth";

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<
      IAuthApiResponse<ISignInResponseData>,
      { body: ISignInRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/login`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    activateAccount: build.mutation<
      IAuthApiResponse<IAccountActivationResponseData>,
      { body: FormData }
    >({
      query: (req) => ({
        url: `${auth_url}/resident-activation`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    verifyActivationOtp: build.mutation<
      IAuthApiResponse<IActivationStatusData>,
      { body: IOtpVerifyRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/activation-otp-verify`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    getActivationStatus: build.query<
      IAuthApiResponse<IActivationStatusData>,
      { email?: string } | void
    >({
      query: (params) => ({
        url: `${auth_url}/activation-status`,
        method: "GET",
        params: params ?? undefined,
      }),
      providesTags: [tagTypes.auth],
    }),
    updateActivationUnit: build.mutation<
      IAuthApiResponse<IActivationStatusData>,
      { params: { id: string }; body: IUpdateActivationUnitRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/activation-unit/${req.params.id}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    deleteActivationDocument: build.mutation<
      IAuthApiResponse<null>,
      { params: { documentId: string } }
    >({
      query: (req) => ({
        url: `${auth_url}/activation-document/${req.params.documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    forgetPassword: build.mutation<
      IAuthApiResponse<IForgetPasswordResponseData>,
      { body: IForgetPasswordRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/forgot-password-otpByEmail`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    resendForgetOTP: build.mutation<
      IAuthApiResponse<null>,
      { body: IResendOtpRequest }
    >({
      query: (req) => ({
        url: `/otp/resend-email-otp`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    forgetOtpVerify: build.mutation<
      IAuthApiResponse<string>,
      { body: IOtpVerifyRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/forgot-password-otp-match`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    resetPassword: build.mutation<
      IAuthApiResponse<null>,
      { body: IResetPasswordRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/forgot-password-reset`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    changePassword: build.mutation<
      IAuthApiResponse<null>,
      { body: IChangePasswordRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/change-password`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
  }),
});

export const {
  useLoginMutation,
  useActivateAccountMutation,
  useVerifyActivationOtpMutation,
  useGetActivationStatusQuery,
  useLazyGetActivationStatusQuery,
  useUpdateActivationUnitMutation,
  useDeleteActivationDocumentMutation,
  useForgetPasswordMutation,
  useResendForgetOTPMutation,
  useForgetOtpVerifyMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} = authApi;

export default authApi;
