import {
  IAmenityBooking,
  IAmenityItem,
  IBookAmenityRequest,
  ICastBallotRequest,
  ICommunityBylawDoc,
  ICommunityHubSummary,
  ICommunityIncidentItem,
  ICommunityMeeting,
  ICommunityNoticeItem,
  IElectionSummary,
  IUpdateMeetingRsvpRequest,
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
        summary: ICommunityHubSummary;
        amenities: IAmenityItem[];
        bookings: IAmenityBooking[];
        notices: ICommunityNoticeItem[];
        election: IElectionSummary;
        incidents: ICommunityIncidentItem[];
        meetings: ICommunityMeeting[];
        bylaws: ICommunityBylawDoc[];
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

    castElectionBallot: builder.mutation<
      IApiEnvelope<null>,
      { body: ICastBallotRequest }
    >({
      query: (req) => ({
        url: "/resident/community/voting/cast",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.community],
    }),

    createCommunityIncident: builder.mutation<
      IApiEnvelope<ICommunityIncidentItem>,
      { body: FormData }
    >({
      query: (req) => ({
        url: "/resident/community/incidents",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.community],
    }),

    resolveCommunityIncident: builder.mutation<
      IApiEnvelope<ICommunityIncidentItem>,
      { params: { incidentId: string } }
    >({
      query: (req) => ({
        url: `/resident/community/incidents/${req.params.incidentId}/resolve`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.community],
    }),

    updateMeetingRsvp: builder.mutation<
      IApiEnvelope<ICommunityMeeting>,
      { body: IUpdateMeetingRsvpRequest }
    >({
      query: (req) => ({
        url: `/resident/community/meetings/${req.body.meetingId}/rsvp`,
        method: "PATCH",
        body: { rsvpChoice: req.body.rsvpChoice },
      }),
      invalidatesTags: [tagTypes.community],
    }),
  }),
});

export const {
  useGetCommunityHubOverviewQuery,
  useCreateAmenityBookingMutation,
  useCancelAmenityBookingMutation,
  useCastElectionBallotMutation,
  useCreateCommunityIncidentMutation,
  useResolveCommunityIncidentMutation,
  useUpdateMeetingRsvpMutation,
} = communityApi;

export default communityApi;
