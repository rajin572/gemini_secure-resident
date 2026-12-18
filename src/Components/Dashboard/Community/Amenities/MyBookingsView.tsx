import { useState } from "react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IAmenityBooking, TBookingStatus } from "@/types";
import { cn } from "@/lib/utils";

interface MyBookingsViewProps {
  bookings: IAmenityBooking[];
  onViewDetails: (booking: IAmenityBooking) => void;
  onBookNewAmenity: () => void;
}

const BOOKING_FILTERS: Array<"All" | TBookingStatus> = [
  "All",
  "Upcoming",
  "Payment Pending",
  "Completed",
  "Cancelled",
];

const STATUS_TAG_THEME: Record<
  TBookingStatus,
  "success" | "error" | "blue" | "warning"
> = {
  Upcoming: "success",
  "Payment Pending": "warning",
  Cancelled: "error",
  Completed: "blue",
};

const MyBookingsView = ({
  bookings,
  onViewDetails,
  onBookNewAmenity,
}: MyBookingsViewProps) => {
  const [filter, setFilter] = useState<"All" | TBookingStatus>("All");
  const visibleBookings =
    filter === "All"
      ? bookings
      : bookings.filter((booking) => booking.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {BOOKING_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                filter === item
                  ? "bg-[#081326] text-white"
                  : "bg-white border border-slate-200 text-black hover:bg-slate-50"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onBookNewAmenity}
          className="h-9 rounded-lg bg-[#0d5ef4] hover:bg-[#0b52d6] px-4 text-xs font-semibold text-white transition-colors cursor-pointer"
        >
          + Book New Amenity
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visibleBookings.map((booking) => (
          <article
            key={booking._id}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Tag
                  theme={STATUS_TAG_THEME[booking.status]}
                  className="rounded-md px-2.5 py-0.5 text-[11px]"
                >
                  {booking.status}
                </Tag>
                <span className="font-mono text-xs font-medium text-black">
                  {booking.accessCode || "Pay at office"}
                </span>
              </div>

              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-black">
                  {booking.amenityName}
                </h3>
                <p className="text-xs text-black mt-1">
                  {booking.eventTitle}
                </p>
                <p className="text-xs text-black mt-0.5">
                  {booking.dateLabel} · {booking.timeLabel}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onViewDetails(booking)}
              className="h-9 w-full rounded-lg bg-[#081326] hover:bg-[#10203d] text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              View Details
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default MyBookingsView;
