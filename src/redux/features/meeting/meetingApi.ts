import {
  IAuthApiResponse,
  IGetMeetingDetailsResponse,
  IGetMeetingListArgs,
  IGetMeetingListResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const meetingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMeetings: builder.query<IGetMeetingListResponse, IGetMeetingListArgs>({
      query: (params) => ({ url: "/v1/meetings", method: "GET", params }),
      providesTags: [tagTypes.meeting],
    }),

    getMeetingDetails: builder.query<IGetMeetingDetailsResponse, number>({
      query: (id) => ({ url: `/v1/meetings/${id}`, method: "GET" }),
      providesTags: [tagTypes.meeting],
    }),

    confirmMeetingAttendance: builder.mutation<
      IAuthApiResponse,
      { params: { id: number }; body: FormData }
    >({
      query: ({ params, body }) => ({
        url: `/v1/meetings/${params.id}/confirm-attendance`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.meeting],
    }),
  }),
});

export const {
  useGetMeetingsQuery,
  useGetMeetingDetailsQuery,
  useConfirmMeetingAttendanceMutation,
} = meetingApi;
export default meetingApi;
