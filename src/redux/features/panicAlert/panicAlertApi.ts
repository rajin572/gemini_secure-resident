import {
  ITriggerPanicAlertResponse,
  IUpdatePanicTelemetryResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const panicAlertApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    triggerPanicAlert: builder.mutation<
      ITriggerPanicAlertResponse,
      { body: FormData }
    >({
      query: ({ body }) => ({
        url: "/v1/panic-alerts/trigger",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.recentActivity],
    }),

    updatePanicTelemetry: builder.mutation<
      IUpdatePanicTelemetryResponse,
      { body: FormData; params: { id: number } }
    >({
      query: ({ body, params }) => ({
        url: `/v1/panic-alerts/${params.id}/telemetry`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useTriggerPanicAlertMutation, useUpdatePanicTelemetryMutation } =
  panicAlertApi;
export default panicAlertApi;
