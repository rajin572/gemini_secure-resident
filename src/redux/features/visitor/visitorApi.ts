import {
  ICreateVisitorPayload,
  IGetVisitorDetailResponse,
  IGetVisitorListResponse,
  IGetVisitorTrackingResponse,
  VisitorListTab,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetVisitorsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: Exclude<VisitorListTab, "all">;
}

const visitorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVisitors: builder.query<IGetVisitorListResponse, IGetVisitorsArgs | void>({
      query: (params) => ({
        url: "/visitors",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.visitor],
    }),

    getVisitorDetails: builder.query<IGetVisitorDetailResponse, string>({
      query: (id) => ({
        url: `/visitors/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.visitor],
    }),

    getVisitorTracking: builder.query<IGetVisitorTrackingResponse, string>({
      query: (id) => ({
        url: `/visitors/${id}/tracking`,
        method: "GET",
      }),
      providesTags: [tagTypes.visitor],
    }),

    createVisitor: builder.mutation<unknown, { body: ICreateVisitorPayload }>({
      query: ({ body }) => ({
        url: "/visitors",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.visitor],
    }),

    endVisit: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/visitors/${params.id}/end-visit`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.visitor],
    }),

    cancelAccessPass: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/visitors/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.visitor],
    }),
  }),
});

export const {
  useGetVisitorsQuery,
  useGetVisitorDetailsQuery,
  useGetVisitorTrackingQuery,
  useCreateVisitorMutation,
  useEndVisitMutation,
  useCancelAccessPassMutation,
} = visitorApi;
export default visitorApi;
