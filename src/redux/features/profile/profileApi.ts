import {
  IAuthApiResponse,
  IGetEmergencyContactDetailsResponse,
  IGetEmergencyContactListResponse,
  IGetFaqsResponse,
  IGetResidentHouseholdDetailsResponse,
  IGetResidentHouseholdListResponse,
  IGetVehicleDetailsResponse,
  IGetVehicleListResponse,
  IProfileListArgs,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

type FormBody = { body: FormData };
type IdParams = { params: { id: number } };

const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    updateProfile: builder.mutation<IAuthApiResponse, FormBody>({
      query: ({ body }) => ({
        url: "/v1/auth/resident-profile-update",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.auth],
    }),

    updateAvatar: builder.mutation<IAuthApiResponse, FormBody>({
      query: ({ body }) => ({ url: "/v1/profile/avatar", method: "POST", body }),
      invalidatesTags: [tagTypes.auth],
    }),

    getHouseholdList: builder.query<IGetResidentHouseholdListResponse, IProfileListArgs>({
      query: (params) => ({ url: "/v1/households", method: "GET", params }),
      providesTags: [tagTypes.familyMember],
    }),

    getHouseholdDetails: builder.query<IGetResidentHouseholdDetailsResponse, string>({
      query: (id) => ({ url: `/v1/households/${id}`, method: "GET" }),
      providesTags: [tagTypes.familyMember],
    }),

    createHousehold: builder.mutation<IAuthApiResponse, FormBody>({
      query: ({ body }) => ({ url: "/v1/households", method: "POST", body }),
      invalidatesTags: [tagTypes.familyMember],
    }),

    // Laravel reads multipart bodies only on POST, so updates are POST + `_method=PUT` in the body.
    updateHousehold: builder.mutation<IAuthApiResponse, FormBody & IdParams>({
      query: ({ params, body }) => ({
        url: `/v1/households/${params.id}`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.familyMember],
    }),

    deleteHousehold: builder.mutation<IAuthApiResponse, IdParams>({
      query: ({ params }) => ({
        url: `/v1/households/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.familyMember],
    }),

    getVehicleList: builder.query<IGetVehicleListResponse, IProfileListArgs>({
      query: (params) => ({ url: "/v1/vehicles", method: "GET", params }),
      providesTags: [tagTypes.vehicle],
    }),

    getVehicleDetails: builder.query<IGetVehicleDetailsResponse, string>({
      query: (id) => ({ url: `/v1/vehicles/${id}`, method: "GET" }),
      providesTags: [tagTypes.vehicle],
    }),

    createVehicle: builder.mutation<IAuthApiResponse, FormBody>({
      query: ({ body }) => ({ url: "/v1/vehicles", method: "POST", body }),
      invalidatesTags: [tagTypes.vehicle],
    }),

    updateVehicle: builder.mutation<IAuthApiResponse, FormBody & IdParams>({
      query: ({ params, body }) => ({
        url: `/v1/vehicles/${params.id}`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.vehicle],
    }),

    deleteVehicle: builder.mutation<IAuthApiResponse, IdParams>({
      query: ({ params }) => ({
        url: `/v1/vehicles/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.vehicle],
    }),

    getEmergencyContactList: builder.query<
      IGetEmergencyContactListResponse,
      IProfileListArgs
    >({
      query: (params) => ({
        url: "/v1/emergency-contacts",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.emergencyContact],
    }),

    getEmergencyContactDetails: builder.query<
      IGetEmergencyContactDetailsResponse,
      string
    >({
      query: (id) => ({ url: `/v1/emergency-contacts/${id}`, method: "GET" }),
      providesTags: [tagTypes.emergencyContact],
    }),

    createEmergencyContact: builder.mutation<IAuthApiResponse, FormBody>({
      query: ({ body }) => ({
        url: "/v1/emergency-contacts",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.emergencyContact],
    }),

    updateEmergencyContact: builder.mutation<
      IAuthApiResponse,
      FormBody & IdParams
    >({
      query: ({ params, body }) => ({
        url: `/v1/emergency-contacts/${params.id}`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.emergencyContact],
    }),

    deleteEmergencyContact: builder.mutation<IAuthApiResponse, IdParams>({
      query: ({ params }) => ({
        url: `/v1/emergency-contacts/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.emergencyContact],
    }),

    getFaqs: builder.query<IGetFaqsResponse, void>({
      query: () => ({ url: "/v1/faqs", method: "GET" }),
      providesTags: [tagTypes.helpCenter],
    }),
  }),
});

export const {
  useUpdateProfileMutation,
  useUpdateAvatarMutation,
  useGetHouseholdListQuery,
  useGetHouseholdDetailsQuery,
  useCreateHouseholdMutation,
  useUpdateHouseholdMutation,
  useDeleteHouseholdMutation,
  useGetVehicleListQuery,
  useGetVehicleDetailsQuery,
  useCreateVehicleMutation,
  useUpdateVehicleMutation,
  useDeleteVehicleMutation,
  useGetEmergencyContactListQuery,
  useGetEmergencyContactDetailsQuery,
  useCreateEmergencyContactMutation,
  useUpdateEmergencyContactMutation,
  useDeleteEmergencyContactMutation,
  useGetFaqsQuery,
} = profileApi;
export default profileApi;
