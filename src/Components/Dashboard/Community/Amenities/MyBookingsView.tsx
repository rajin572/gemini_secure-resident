import { useState } from "react";
import { Plus } from "lucide-react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IAmenityBooking, TBookingStatus } from "@/types";
import { cn } from "@/lib/utils";
import {
  formatBookingDate,
  formatTimeRange,
  getBookingCode,
  getBookingStatus,
} from "./amenityUtils";

interface MyBookingsViewProps {
  bookings: IAmenityBooking[];
  onViewDetails: (booking: IAmenityBooking) => void;
  onBookNewAmenity: () => void;
}

type TBookingFilter = "All" | TBookingStatus;

const STATUS_TAG_CLASS: Record<TBookingStatus, string> = {
  Upcoming: "bg-green-50 text-green-700",
  "Payment Pending": "bg-amber-50 text-amber-700",
  Cancelled: "bg-red-50 text-red-600",
  Completed: "bg-slate-100 text-slate-700",
};

const MyBookingsView = ({
  bookings,
  onViewDetails,
  onBookNewAmenity,
}: MyBookingsViewProps) => {
  const [filter, setFilter] = useState<TBookingFilter>("All");
  const hasPending = bookings.some(
    (booking) => getBookingStatus(booking) === "Payment Pending"
  );
  const filters: TBookingFilter[] = [
    "All",
    "Upcoming",
    ...(hasPending ? (["Payment Pending"] as const) : []),
    "Completed",
    "Cancelled",
  ];
  const visibleBookings =
    filter === "All"
      ? bookings
      : bookings.filter((booking) => getBookingStatus(booking) === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                filter === item
                  ? "bg-[#0f172a] text-white"
                  : "text-slate-900 hover:bg-slate-200/60"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onBookNewAmenity}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#155dfc] px-4 text-sm font-medium text-white transition-colors hover:bg-[#0b4fd8] cursor-pointer"
        >
          <Plus className="size-4" />
          <span>Book New Amenity</span>
        </button>
      </div>

      {visibleBookings.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-500">
          No bookings found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleBookings.map((booking) => {
            const status = getBookingStatus(booking);
            return (
              <article
                key={booking.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <Tag
                    className={cn(
                      "rounded-md border-0 px-2.5 py-0.5 text-xs font-medium",
                      STATUS_TAG_CLASS[status]
                    )}
                  >
                    {status}
                  </Tag>
                  <span className="font-mono text-xs text-slate-900">
                    {status === "Payment Pending"
                      ? "Pay at office"
                      : getBookingCode(booking)}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  {booking.amenity?.amenity_name ?? ""}
                </h3>
                <p className="mt-1 text-xs text-slate-900">
                  {booking.event_title}
                </p>
                <p className="mt-1 text-xs text-slate-900">
                  {formatBookingDate(booking.booking_date)} ·{" "}
                  {formatTimeRange(booking.start_time, booking.end_time)}
                </p>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => onViewDetails(booking)}
                    className="h-8 w-full rounded-md bg-[#0f172a] text-xs font-medium text-white transition-colors hover:bg-[#1e293b] cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookingsView;
