import {
  IAuthApiResponse,
  ICreateAmenityBookingResponse,
  IAmenityMonthArgs,
  IGetAmenityBlockedDatesArgs,
  IGetAmenityBlockedDatesResponse,
  IGetAmenityBookingDetailsResponse,
  IGetAmenityCalendarOverviewResponse,
  IGetAmenityDetailsArgs,
  IGetAmenityDetailsResponse,
  IGetAmenityListArgs,
  IGetAmenityListResponse,
  IGetAmenityMyCalendarResponse,
  IGetMyAmenityBookingsArgs,
  IGetMyAmenityBookingsResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const amenityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAmenities: builder.query<IGetAmenityListResponse, IGetAmenityListArgs>({
      query: (params) => ({ url: "/v1/amenities", method: "GET", params }),
      providesTags: [tagTypes.amenity],
    }),

    getAmenityDetails: builder.query<
      IGetAmenityDetailsResponse,
      IGetAmenityDetailsArgs
    >({
      query: ({ id, date }) => ({
        url: `/v1/amenities/${id}`,
        method: "GET",
        params: { date },
      }),
      providesTags: [tagTypes.amenity, tagTypes.amenityBooking],
    }),

    getAmenityCalendarOverview: builder.query<
      IGetAmenityCalendarOverviewResponse,
      IAmenityMonthArgs
    >({
      query: ({ id, month }) => ({
        url: `/v1/amenities/${id}/calendar-overview-all`,
        method: "GET",
        params: { month },
      }),
      providesTags: [tagTypes.amenityBooking],
    }),

    getAmenityBlockedDates: builder.query<
      IGetAmenityBlockedDatesResponse,
      IGetAmenityBlockedDatesArgs
    >({
      query: ({ id, ...params }) => ({
        url: `/v1/amenities/${id}/blocked-dates`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.amenity],
    }),

    getAmenityMyCalendar: builder.query<
      IGetAmenityMyCalendarResponse,
      IAmenityMonthArgs
    >({
      query: ({ id, month }) => ({
        url: `/v1/amenities/${id}/calendar-overview-my`,
        method: "GET",
        params: { month },
      }),
      providesTags: [tagTypes.amenityBooking],
    }),

    getMyAmenityBookings: builder.query<
      IGetMyAmenityBookingsResponse,
      IGetMyAmenityBookingsArgs
    >({
      query: (params) => ({ url: "/v1/my-bookings", method: "GET", params }),
      providesTags: [tagTypes.amenityBooking],
    }),

    getAmenityBookingDetails: builder.query<
      IGetAmenityBookingDetailsResponse,
      number
    >({
      query: (id) => ({ url: `/v1/booking-details/${id}`, method: "GET" }),
      providesTags: [tagTypes.amenityBooking],
    }),

    createAmenityBooking: builder.mutation<
      ICreateAmenityBookingResponse,
      { body: FormData }
    >({
      query: ({ body }) => ({
        url: "/v1/amenity-bookings",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.amenityBooking],
    }),

    cancelAmenityBooking: builder.mutation<
      IAuthApiResponse,
      { params: { id: number } }
    >({
      query: ({ params }) => ({
        url: `/v1/amenity-bookings/${params.id}`,
        method: "POST",
      }),
      invalidatesTags: [tagTypes.amenityBooking],
    }),
  }),
});

export const {
  useGetAmenitiesQuery,
  useGetAmenityDetailsQuery,
  useGetAmenityCalendarOverviewQuery,
  useGetAmenityBlockedDatesQuery,
  useGetAmenityMyCalendarQuery,
  useGetMyAmenityBookingsQuery,
  useGetAmenityBookingDetailsQuery,
  useCreateAmenityBookingMutation,
  useCancelAmenityBookingMutation,
} = amenityApi;
export default amenityApi;
