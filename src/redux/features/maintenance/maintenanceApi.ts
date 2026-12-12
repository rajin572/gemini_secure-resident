import {
  IGetMaintenanceDetailResponse,
  IGetMaintenanceListArgs,
  IGetMaintenanceListResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const maintenanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMaintenanceRequests: builder.query<
      IGetMaintenanceListResponse,
      IGetMaintenanceListArgs
    >({
      query: (params) => ({
        url: "/v1/maintenance-requests",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.maintenance],
    }),

    getMaintenanceDetails: builder.query<IGetMaintenanceDetailResponse, string>({
      query: (id) => ({ url: `/v1/maintenance-requests/${id}`, method: "GET" }),
      providesTags: [tagTypes.maintenance],
    }),

    createMaintenanceRequest: builder.mutation<
      IGetMaintenanceDetailResponse,
      { body: FormData }
    >({
      query: ({ body }) => ({
        url: "/v1/maintenance-requests",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.maintenance],
    }),
  }),
});

export const {
  useGetMaintenanceRequestsQuery,
  useGetMaintenanceDetailsQuery,
  useCreateMaintenanceRequestMutation,
} = maintenanceApi;
export default maintenanceApi;
