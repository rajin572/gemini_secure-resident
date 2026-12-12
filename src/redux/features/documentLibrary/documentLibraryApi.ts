import {
  IGetDocumentLibraryDetailsResponse,
  IGetDocumentLibraryListArgs,
  IGetDocumentLibraryListResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const documentLibraryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDocumentLibrary: builder.query<
      IGetDocumentLibraryListResponse,
      IGetDocumentLibraryListArgs
    >({
      query: (params) => ({ url: "/v1/document-library", method: "GET", params }),
      providesTags: [tagTypes.documentLibrary],
    }),

    getDocumentLibraryDetails: builder.query<
      IGetDocumentLibraryDetailsResponse,
      number
    >({
      query: (id) => ({ url: `/v1/document-library/${id}`, method: "GET" }),
      providesTags: [tagTypes.documentLibrary],
    }),
  }),
});

export const { useGetDocumentLibraryQuery, useGetDocumentLibraryDetailsQuery } =
  documentLibraryApi;
export default documentLibraryApi;
