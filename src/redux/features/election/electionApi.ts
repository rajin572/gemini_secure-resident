import {
  IAuthApiResponse,
  IElectionMutationArgs,
  IGetElectionDetailsResponse,
  IGetElectionListArgs,
  IGetElectionListResponse,
  IGetElectionResultsResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const electionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getElections: builder.query<IGetElectionListResponse, IGetElectionListArgs>({
      query: (params) => ({
        url: "/v1/resident-elections",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.election],
    }),

    getElectionDetails: builder.query<IGetElectionDetailsResponse, number>({
      query: (id) => ({ url: `/v1/resident-elections/${id}`, method: "GET" }),
      providesTags: [tagTypes.election],
    }),

    getElectionResults: builder.query<IGetElectionResultsResponse, number>({
      query: (id) => ({
        url: `/v1/resident-elections/${id}/results`,
        method: "GET",
      }),
      providesTags: [tagTypes.election],
    }),

    applyForNomination: builder.mutation<IAuthApiResponse, IElectionMutationArgs>({
      query: ({ params, body }) => ({
        url: `/v1/resident-elections/${params.id}/nominate`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.election],
    }),

    castElectionVote: builder.mutation<IAuthApiResponse, IElectionMutationArgs>({
      query: ({ params, body }) => ({
        url: `/v1/resident-elections/${params.id}/vote`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.election],
    }),
  }),
});

export const {
  useGetElectionsQuery,
  useGetElectionDetailsQuery,
  useGetElectionResultsQuery,
  useApplyForNominationMutation,
  useCastElectionVoteMutation,
} = electionApi;
export default electionApi;
