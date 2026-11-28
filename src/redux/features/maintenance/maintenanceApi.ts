import {
  IGetMaintenanceDetailResponse,
  IGetMaintenanceListResponse,
  MaintenanceTab,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetMaintenanceArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: Exclude<MaintenanceTab, "all">;
}

const maintenanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMaintenanceTickets: builder.query<
      IGetMaintenanceListResponse,
      IGetMaintenanceArgs | void
    >({
      query: (params) => ({
        url: "/maintenance",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.maintenance],
    }),

    getMaintenanceDetails: builder.query<IGetMaintenanceDetailResponse, string>({
      query: (ticketCode) => ({
        url: `/maintenance/${ticketCode}`,
        method: "GET",
      }),
      providesTags: [tagTypes.maintenance],
    }),

    createMaintenanceTicket: builder.mutation<unknown, { body: FormData }>({
      query: ({ body }) => ({
        url: "/maintenance",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.maintenance],
    }),

    markMaintenanceCompleted: builder.mutation<
      unknown,
      { params: { ticketCode: string } }
    >({
      query: ({ params }) => ({
        url: `/maintenance/${params.ticketCode}/complete`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.maintenance],
    }),
  }),
});

export const {
  useGetMaintenanceTicketsQuery,
  useGetMaintenanceDetailsQuery,
  useCreateMaintenanceTicketMutation,
  useMarkMaintenanceCompletedMutation,
} = maintenanceApi;
export default maintenanceApi;
