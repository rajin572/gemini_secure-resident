import {
  IAuthApiResponse,
  IGetNotificationsArgs,
  IGetNotificationsByTypeArgs,
  IGetNotificationsByTypeResponse,
  IGetNotificationsResponse,
  IGetUnreadNotificationCountResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

type NotificationIdArgs = { params: { id: string } };

const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<
      IGetNotificationsResponse,
      IGetNotificationsArgs
    >({
      query: (params) => ({ url: "/v1/notifications", method: "GET", params }),
      providesTags: [tagTypes.notification],
    }),

    getNotificationsByType: builder.query<
      IGetNotificationsByTypeResponse,
      IGetNotificationsByTypeArgs
    >({
      query: (params) => ({
        url: "/v1/notifications/by-type",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.notification],
    }),

    getUnreadNotifications: builder.query<
      IGetNotificationsResponse,
      IGetNotificationsArgs
    >({
      query: (params) => ({
        url: "/v1/notifications/unread",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.notification],
    }),

    getUnreadNotificationCount: builder.query<
      IGetUnreadNotificationCountResponse,
      void
    >({
      query: () => ({ url: "/v1/notifications/count", method: "GET" }),
      providesTags: [tagTypes.notification],
    }),

    markNotificationRead: builder.mutation<IAuthApiResponse, NotificationIdArgs>(
      {
        query: ({ params }) => ({
          url: `/v1/notifications/${params.id}/read`,
          method: "POST",
        }),
        invalidatesTags: [tagTypes.notification],
      }
    ),

    markNotificationUnread: builder.mutation<
      IAuthApiResponse,
      NotificationIdArgs
    >({
      query: ({ params }) => ({
        url: `/v1/notifications/${params.id}/unread`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.notification],
    }),

    markAllNotificationsRead: builder.mutation<IAuthApiResponse, void>({
      query: () => ({ url: "/v1/notifications/mark-all-read", method: "POST" }),
      invalidatesTags: [tagTypes.notification],
    }),

    deleteNotification: builder.mutation<IAuthApiResponse, NotificationIdArgs>({
      query: ({ params }) => ({
        url: `/v1/notifications/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.notification],
    }),

    deleteAllNotifications: builder.mutation<IAuthApiResponse, void>({
      query: () => ({ url: "/v1/notifications", method: "DELETE" }),
      invalidatesTags: [tagTypes.notification],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetNotificationsByTypeQuery,
  useGetUnreadNotificationsQuery,
  useGetUnreadNotificationCountQuery,
  useMarkNotificationReadMutation,
  useMarkNotificationUnreadMutation,
  useMarkAllNotificationsReadMutation,
  useDeleteNotificationMutation,
  useDeleteAllNotificationsMutation,
} = notificationApi;
export default notificationApi;
