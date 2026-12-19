import {
  IAuthApiResponse,
  IAuthTokenData,
  ICommunityOption,
  IChangePasswordRequest,
  IForgetPasswordRequest,
  IMeUser,
  IOtpVerifyRequest,
  IRegistrationData,
  IResetPasswordRequest,
  IResetTokenData,
  ISignInRequest,
} from "@/types";
import { toFormData } from "@/utils/authCookies";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const auth_url = "/v1/auth";

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<
      IAuthApiResponse<IAuthTokenData>,
      { body: ISignInRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/login`,
        method: "POST",
        // The server drops the connection when login comes as form-data; JSON works.
        body: req.body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    getCommunityList: build.query<IAuthApiResponse<ICommunityOption[]>, void>(
      {
        query: () => ({
          url: "/v1/community-list",
          method: "GET",
        }),
      },
    ),
    residentRegistration: build.mutation<
      IAuthApiResponse<IRegistrationData>,
      { body: FormData }
    >({
      query: (req) => ({
        url: `${auth_url}/resident-registration`,
        method: "POST",
        body: req.body,
      }),
    }),
    verifyOtp: build.mutation<
      IAuthApiResponse<IAuthTokenData | IResetTokenData>,
      { body: IOtpVerifyRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/verify-otp`,
        method: "POST",
        body: toFormData(req.body),
      }),
      invalidatesTags: [tagTypes.auth],
    }),
    getMe: build.query<IAuthApiResponse<IMeUser>, void>({
      query: () => ({
        url: `${auth_url}/me`,
        method: "GET",
      }),
      providesTags: [tagTypes.auth],
    }),
    forgetPassword: build.mutation<
      IAuthApiResponse,
      { body: IForgetPasswordRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/forgot-password`,
        method: "POST",
        body: toFormData(req.body),
      }),
    }),
    resetPassword: build.mutation<
      IAuthApiResponse,
      { body: IResetPasswordRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/reset-password`,
        method: "POST",
        body: toFormData(req.body),
      }),
    }),
    logout: build.mutation<IAuthApiResponse, void>({
      query: () => ({
        url: `${auth_url}/logout`,
        method: "POST",
      }),
    }),
    changePassword: build.mutation<
      IAuthApiResponse,
      { body: IChangePasswordRequest }
    >({
      query: (req) => ({
        url: `${auth_url}/change-password`,
        method: "POST",
        body: toFormData(req.body),
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useGetCommunityListQuery,
  useResidentRegistrationMutation,
  useVerifyOtpMutation,
  useGetMeQuery,
  useLazyGetMeQuery,
  useForgetPasswordMutation,
  useResetPasswordMutation,
  useLogoutMutation,
  useChangePasswordMutation,
} = authApi;

export default authApi;
