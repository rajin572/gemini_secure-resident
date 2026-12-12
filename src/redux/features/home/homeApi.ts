import {
  IGetRecentActivitiesArgs,
  IGetRecentActivitiesResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const homeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRecentActivities: builder.query<
      IGetRecentActivitiesResponse,
      IGetRecentActivitiesArgs
    >({
      query: (params) => ({
        url: "/v1/recent-activities",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.recentActivity],
    }),
  }),
});

export const { useGetRecentActivitiesQuery } = homeApi;
export default homeApi;
