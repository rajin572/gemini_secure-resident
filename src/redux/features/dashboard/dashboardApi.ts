import {
  IGetDashboardOverviewResponse,
  IGetOperationalAlertsResponse,
  IGetResidentHomeOverviewResponse,
  IGetResidentNotificationsResponse,
  IPanicAlertResponse,
  IPanicAlertTriggerRequest,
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

    getResidentNotifications: builder.query<
      IGetResidentNotificationsResponse,
      { category?: string } | void
    >({
      query: (params) => ({
        url: "/resident/notifications",
        method: "GET",
        params: params ?? undefined,
      }),
      providesTags: [tagTypes.dashboard],
    }),

    markAllNotificationsRead: builder.mutation<
      { success: boolean; message: string },
      void
    >({
      query: () => ({
        url: "/resident/notifications/mark-all-read",
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.dashboard],
    }),

    markNotificationRead: builder.mutation<
      { success: boolean; message: string },
      { params: { id: string } }
    >({
      query: (req) => ({
        url: `/resident/notifications/${req.params.id}/read`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.dashboard],
    }),

    triggerPanicAlert: builder.mutation<
      IPanicAlertResponse,
      { body: IPanicAlertTriggerRequest }
    >({
      query: (req) => ({
        url: "/resident/panic-alert",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.dashboard],
    }),

    cancelPanicAlert: builder.mutation<
      { success: boolean; message: string },
      { params: { alertId: string } }
    >({
      query: (req) => ({
        url: `/resident/panic-alert/${req.params.alertId}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.dashboard],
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
  useGetResidentNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
  useTriggerPanicAlertMutation,
  useCancelPanicAlertMutation,
  useReportIncidentMutation,
} = dashboardApi;

export default dashboardApi;
