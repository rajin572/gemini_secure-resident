import {
  IGetDashboardOverviewResponse,
  IGetOperationalAlertsResponse,
  IGetResidentHomeOverviewResponse,
  IReportIncidentRequest,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardOverview: builder.query<IGetDashboardOverviewResponse, void>({
      query: () => ({
        url: "/admin/dashboard/overview",
        method: "GET",
      }),
      providesTags: [tagTypes.dashboard],
    }),

    getOperationalAlerts: builder.query<IGetOperationalAlertsResponse, void>({
      query: () => ({
        url: "/admin/dashboard/alerts",
        method: "GET",
      }),
      providesTags: [tagTypes.dashboard],
    }),

    getResidentHomeOverview: builder.query<
      IGetResidentHomeOverviewResponse,
      void
    >({
      query: () => ({
        url: "/resident/home/overview",
        method: "GET",
      }),
      providesTags: [tagTypes.dashboard],
    }),

    reportIncident: builder.mutation<
      { success: boolean; message: string },
      { body: IReportIncidentRequest }
    >({
      query: (req) => ({
        url: "/resident/incidents",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.dashboard],
    }),
  }),
});

export const {
  useGetDashboardOverviewQuery,
  useGetOperationalAlertsQuery,
  useGetResidentHomeOverviewQuery,
  useReportIncidentMutation,
} = dashboardApi;

export default dashboardApi;
