import {
  IAuthApiResponse,
  IGetIncidentDetailsResponse,
  IGetIncidentListArgs,
  IGetIncidentListResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const incidentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getIncidents: builder.query<IGetIncidentListResponse, IGetIncidentListArgs>({
      query: (params) => ({ url: "/v1/incident", method: "GET", params }),
      providesTags: [tagTypes.incident],
    }),

    getIncidentDetails: builder.query<IGetIncidentDetailsResponse, number>({
      query: (id) => ({ url: `/v1/incident/${id}`, method: "GET" }),
      providesTags: [tagTypes.incident],
    }),

    createIncident: builder.mutation<IGetIncidentDetailsResponse, { body: FormData }>({
      query: ({ body }) => ({ url: "/v1/incident", method: "POST", body }),
      invalidatesTags: [tagTypes.incident],
    }),

    resolveIncident: builder.mutation<IAuthApiResponse, { params: { id: number } }>({
      query: ({ params }) => ({
        url: `/v1/incident/${params.id}/resolve`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.incident],
    }),
  }),
});

export const {
  useGetIncidentsQuery,
  useGetIncidentDetailsQuery,
  useCreateIncidentMutation,
  useResolveIncidentMutation,
} = incidentApi;
export default incidentApi;
