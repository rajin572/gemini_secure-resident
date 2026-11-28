import {
  IGetAppSettingsResponse,
  IGetEmergencyContactResponse,
  IGetEmergencyContactsResponse,
  IGetFamilyMemberResponse,
  IGetFamilyMembersResponse,
  IGetHelpCenterResponse,
  IGetProfileResponse,
  IGetVehicleResponse,
  IGetVehiclesResponse,
  IUpdateAppSettingsPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<IGetProfileResponse, void>({
      query: () => ({ url: "/profile", method: "GET" }),
      providesTags: [tagTypes.profile],
    }),

    updateProfile: builder.mutation<unknown, { body: FormData }>({
      query: ({ body }) => ({ url: "/profile", method: "PATCH", body }),
      invalidatesTags: [tagTypes.profile],
    }),

    getFamilyMembers: builder.query<IGetFamilyMembersResponse, void>({
      query: () => ({ url: "/profile/household", method: "GET" }),
      providesTags: [tagTypes.familyMember],
    }),

    getFamilyMemberDetails: builder.query<IGetFamilyMemberResponse, string>({
      query: (id) => ({ url: `/profile/household/${id}`, method: "GET" }),
      providesTags: [tagTypes.familyMember],
    }),

    createFamilyMember: builder.mutation<unknown, { body: FormData }>({
      query: ({ body }) => ({ url: "/profile/household", method: "POST", body }),
      invalidatesTags: [tagTypes.familyMember, tagTypes.profile],
    }),

    updateFamilyMember: builder.mutation<
      unknown,
      { params: { id: string }; body: FormData }
    >({
      query: ({ params, body }) => ({
        url: `/profile/household/${params.id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.familyMember],
    }),

    deleteFamilyMember: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/profile/household/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.familyMember, tagTypes.profile],
    }),

    getVehicles: builder.query<IGetVehiclesResponse, void>({
      query: () => ({ url: "/profile/vehicles", method: "GET" }),
      providesTags: [tagTypes.vehicle],
    }),

    getVehicleDetails: builder.query<IGetVehicleResponse, string>({
      query: (id) => ({ url: `/profile/vehicles/${id}`, method: "GET" }),
      providesTags: [tagTypes.vehicle],
    }),

    createVehicle: builder.mutation<unknown, { body: FormData }>({
      query: ({ body }) => ({ url: "/profile/vehicles", method: "POST", body }),
      invalidatesTags: [tagTypes.vehicle, tagTypes.profile],
    }),

    updateVehicle: builder.mutation<
      unknown,
      { params: { id: string }; body: FormData }
    >({
      query: ({ params, body }) => ({
        url: `/profile/vehicles/${params.id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.vehicle],
    }),

    deleteVehicle: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/profile/vehicles/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.vehicle, tagTypes.profile],
    }),

    getEmergencyContacts: builder.query<IGetEmergencyContactsResponse, void>({
      query: () => ({ url: "/profile/emergency-contacts", method: "GET" }),
      providesTags: [tagTypes.emergencyContact],
    }),

    getEmergencyContactDetails: builder.query<IGetEmergencyContactResponse, string>({
      query: (id) => ({ url: `/profile/emergency-contacts/${id}`, method: "GET" }),
      providesTags: [tagTypes.emergencyContact],
    }),

    createEmergencyContact: builder.mutation<unknown, { body: FormData }>({
      query: ({ body }) => ({
        url: "/profile/emergency-contacts",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.emergencyContact, tagTypes.profile],
    }),

    updateEmergencyContact: builder.mutation<
      unknown,
      { params: { id: string }; body: FormData }
    >({
      query: ({ params, body }) => ({
        url: `/profile/emergency-contacts/${params.id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.emergencyContact],
    }),

    deleteEmergencyContact: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/profile/emergency-contacts/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.emergencyContact, tagTypes.profile],
    }),

    getAppSettings: builder.query<IGetAppSettingsResponse, void>({
      query: () => ({ url: "/profile/settings", method: "GET" }),
      providesTags: [tagTypes.appSettings],
    }),

    updateAppSettings: builder.mutation<unknown, { body: IUpdateAppSettingsPayload }>({
      query: ({ body }) => ({ url: "/profile/settings", method: "PATCH", body }),
      invalidatesTags: [tagTypes.appSettings],
    }),

    forceOfflineSync: builder.mutation<unknown, void>({
      query: () => ({ url: "/profile/settings/sync", method: "POST" }),
      invalidatesTags: [tagTypes.appSettings],
    }),

    getHelpCenter: builder.query<IGetHelpCenterResponse, { searchTerm?: string } | void>({
      query: (params) => ({
        url: "/help",
        method: "GET",
        params: { searchParams: params?.searchTerm },
      }),
      providesTags: [tagTypes.helpCenter],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetFamilyMembersQuery,
  useGetFamilyMemberDetailsQuery,
  useCreateFamilyMemberMutation,
  useUpdateFamilyMemberMutation,
  useDeleteFamilyMemberMutation,
  useGetVehiclesQuery,
  useGetVehicleDetailsQuery,
  useCreateVehicleMutation,
  useUpdateVehicleMutation,
  useDeleteVehicleMutation,
  useGetEmergencyContactsQuery,
  useGetEmergencyContactDetailsQuery,
  useCreateEmergencyContactMutation,
  useUpdateEmergencyContactMutation,
  useDeleteEmergencyContactMutation,
  useGetAppSettingsQuery,
  useUpdateAppSettingsMutation,
  useForceOfflineSyncMutation,
  useGetHelpCenterQuery,
} = profileApi;
export default profileApi;
