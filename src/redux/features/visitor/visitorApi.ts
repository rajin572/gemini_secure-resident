import {
  IGetVisitorDetailResponse,
  IGetVisitorListResponse,
  IGetVisitorsArgs,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const visitorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVisitors: builder.query<IGetVisitorListResponse, IGetVisitorsArgs>({
      query: (params) => ({ url: "/v1/visitors", method: "GET", params }),
      providesTags: [tagTypes.visitor],
    }),

    getVisitorDetails: builder.query<IGetVisitorDetailResponse, string>({
      query: (id) => ({ url: `/v1/visitors/${id}`, method: "GET" }),
      providesTags: [tagTypes.visitor],
    }),

    createVisitor: builder.mutation<IGetVisitorDetailResponse, { body: FormData }>({
      query: ({ body }) => ({ url: "/v1/visitors", method: "POST", body }),
      invalidatesTags: [tagTypes.visitor],
    }),

    endVisit: builder.mutation<IGetVisitorDetailResponse, { params: { id: number } }>({
      query: ({ params }) => ({
        url: `/v1/visitors/${params.id}/end-visit`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.visitor],
    }),

    cancelAccessPass: builder.mutation<
      IGetVisitorDetailResponse,
      { params: { id: number } }
    >({
      query: ({ params }) => ({
        url: `/v1/visitors/${params.id}/cancel`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.visitor],
    }),
  }),
});

export const {
  useGetVisitorsQuery,
  useGetVisitorDetailsQuery,
  useCreateVisitorMutation,
  useEndVisitMutation,
  useCancelAccessPassMutation,
} = visitorApi;
export default visitorApi;
