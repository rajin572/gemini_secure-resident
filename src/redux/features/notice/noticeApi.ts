import {
  IGetNoticeDetailsResponse,
  IGetNoticeListArgs,
  IGetNoticeListResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const noticeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotices: builder.query<IGetNoticeListResponse, IGetNoticeListArgs>({
      query: (params) => ({ url: "/v1/notices", method: "GET", params }),
      providesTags: [tagTypes.notice],
    }),

    getNoticeDetails: builder.query<IGetNoticeDetailsResponse, number>({
      query: (id) => ({ url: `/v1/notices/${id}`, method: "GET" }),
      providesTags: [tagTypes.notice],
    }),
  }),
});

export const { useGetNoticesQuery, useGetNoticeDetailsQuery } = noticeApi;
export default noticeApi;
