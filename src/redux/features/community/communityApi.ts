import {
  IAmenityBooking,
  IAmenityItem,
  IBookAmenityRequest,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface IApiEnvelope<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

const communityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCommunityHubOverview: builder.query<
      IApiEnvelope<{
        amenities: IAmenityItem[];
        bookings: IAmenityBooking[];
      }>,
      void
    >({
      query: () => ({
        url: "/resident/community/overview",
        method: "GET",
      }),
      providesTags: [tagTypes.community],
    }),

    createAmenityBooking: builder.mutation<
      IApiEnvelope<IAmenityBooking>,
      { body: IBookAmenityRequest }
    >({
      query: (req) => ({
        url: "/resident/community/amenities/bookings",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.community],
    }),

    cancelAmenityBooking: builder.mutation<
      IApiEnvelope<null>,
      { params: { bookingId: string } }
    >({
      query: (req) => ({
        url: `/resident/community/amenities/bookings/${req.params.bookingId}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.community],
    }),




  }),
});

export const {
  useGetCommunityHubOverviewQuery,
  useCreateAmenityBookingMutation,
  useCancelAmenityBookingMutation,
} = communityApi;

export default communityApi;
