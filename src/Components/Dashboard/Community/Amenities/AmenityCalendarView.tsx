import { useState } from "react";
import { IAmenityBooking } from "@/types";
import { cn } from "@/lib/utils";

interface AmenityCalendarViewProps {
  bookings: IAmenityBooking[];
  onViewDetails: (booking: IAmenityBooking) => void;
}

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const OCTOBER_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const LEADING_EMPTY_CELLS = 4;

const AmenityCalendarView = ({
  bookings,
  onViewDetails,
}: AmenityCalendarViewProps) => {
  const [selectedMonth, setSelectedMonth] = useState<"Aug 2026" | "Oct 2026">(
    "Oct 2026"
  );
  const [selectedDay, setSelectedDay] = useState<number>(18);
  const eventDays = new Set([9, 18]);

  const formattedDate = `2026-${
    selectedMonth === "Oct 2026" ? "10" : "08"
  }-${String(selectedDay).padStart(2, "0")}`;

  const matchingBookings = bookings.filter((b) => b.isoDate === formattedDate);
  const displayedBookings =
    matchingBookings.length > 0 ? matchingBookings : [bookings[0]];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            {selectedMonth === "Oct 2026" ? "October 2026" : "August 2026"}
          </h3>

          <div className="inline-flex items-center gap-1.5">
            {(["Aug 2026", "Oct 2026"] as const).map((month) => (
              <button
                key={month}
                type="button"
                onClick={() => setSelectedMonth(month)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer",
                  selectedMonth === month
                    ? "bg-[#081326] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {month}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center">
          {WEEK_DAYS.map((day) => (
            <div
              key={day}
              className="text-[11px] font-medium text-slate-500 py-1"
            >
              {day}
            </div>
          ))}

          {Array.from({ length: LEADING_EMPTY_CELLS }).map((_, idx) => (
            <div key={`empty-${idx}`} />
          ))}

          {OCTOBER_DAYS.map((day) => {
            const isSelected = selectedDay === day;
            const hasEvent = eventDays.has(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={cn(
                  "h-10 rounded-lg text-xs font-semibold flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[#0d5ef4] text-white shadow-xs"
                    : hasEvent
                    ? "bg-blue-50 text-[#0d5ef4] border border-blue-200"
                    : "text-slate-800 hover:bg-slate-100"
                )}
              >
                <span>{day}</span>
                {hasEvent && (
                  <span
                    className={cn(
                      "size-1 rounded-full",
                      isSelected ? "bg-white" : "bg-[#0d5ef4]"
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <h3 className="text-sm sm:text-base font-bold text-slate-900">
          My Bookings on <span className="font-mono">{formattedDate}</span>
        </h3>

        <div className="space-y-3">
          {displayedBookings.map((booking) => (
            <div
              key={booking._id}
              className="rounded-xl border border-slate-200/80 p-4 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs sm:text-[13px] font-bold text-slate-900 truncate">
                  {booking.amenityName}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {booking.timeLabel} · {booking.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onViewDetails(booking)}
                className="h-8 rounded-lg bg-[#081326] hover:bg-[#10203d] px-3.5 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AmenityCalendarView;
