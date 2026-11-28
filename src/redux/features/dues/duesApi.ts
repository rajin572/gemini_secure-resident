import {
  IGetAutoPayResponse,
  IGetDuesSummaryResponse,
  IGetDuesTransactionResponse,
  IGetDuesTransactionsResponse,
  IGetPaymentCardsResponse,
  ICreateDuesPaymentPayload,
  ICreatePaymentCardPayload,
  IUpdateAutoPayPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetDuesTransactionsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
}

const duesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDuesSummary: builder.query<IGetDuesSummaryResponse, void>({
      query: () => ({
        url: "/dues/summary",
        method: "GET",
      }),
      providesTags: [tagTypes.dues],
    }),

    getDuesTransactions: builder.query<
      IGetDuesTransactionsResponse,
      IGetDuesTransactionsArgs | void
    >({
      query: (params) => ({
        url: "/dues/transactions",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
        },
      }),
      providesTags: [tagTypes.dues],
    }),

    getDuesTransactionDetails: builder.query<IGetDuesTransactionResponse, string>({
      query: (id) => ({
        url: `/dues/transactions/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.dues],
    }),

    payDues: builder.mutation<unknown, { body: ICreateDuesPaymentPayload }>({
      query: ({ body }) => ({
        url: "/dues/payments",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.dues],
    }),

    getAutoPaySettings: builder.query<IGetAutoPayResponse, void>({
      query: () => ({
        url: "/dues/autopay",
        method: "GET",
      }),
      providesTags: [tagTypes.dues],
    }),

    updateAutoPay: builder.mutation<unknown, { body: IUpdateAutoPayPayload }>({
      query: ({ body }) => ({
        url: "/dues/autopay",
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.dues],
    }),

    getPaymentCards: builder.query<IGetPaymentCardsResponse, void>({
      query: () => ({
        url: "/dues/cards",
        method: "GET",
      }),
      providesTags: [tagTypes.paymentCard],
    }),

    addPaymentCard: builder.mutation<unknown, { body: ICreatePaymentCardPayload }>({
      query: ({ body }) => ({
        url: "/dues/cards",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.paymentCard],
    }),

    setDefaultPaymentCard: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/dues/cards/${params.id}/default`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.paymentCard],
    }),

    removePaymentCard: builder.mutation<unknown, { params: { id: string } }>({
      query: ({ params }) => ({
        url: `/dues/cards/${params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.paymentCard],
    }),
  }),
});

export const {
  useGetDuesSummaryQuery,
  useGetDuesTransactionsQuery,
  useGetDuesTransactionDetailsQuery,
  usePayDuesMutation,
  useGetAutoPaySettingsQuery,
  useUpdateAutoPayMutation,
  useGetPaymentCardsQuery,
  useAddPaymentCardMutation,
  useSetDefaultPaymentCardMutation,
  useRemovePaymentCardMutation,
} = duesApi;
export default duesApi;
