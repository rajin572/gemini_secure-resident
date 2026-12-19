import { useState } from "react";
import { addMonths, startOfMonth } from "date-fns";
import {
  CalendarDays,
  CalendarX2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ImageOff,
} from "lucide-react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IAmenityBooking } from "@/types";
import { cn } from "@/lib/utils";
import { useGetMyAmenityBookingsQuery } from "@/redux/features/amenity/amenityApi";
import {
  buildCalendarMonth,
  formatIsoDay,
  toIsoDay,
} from "./amenityCalendarUtils";
import {
  MY_BOOKINGS_ARGS,
  MY_BOOKINGS_LIMIT,
  STATUS_TAG_CLASS,
  formatBookingDate,
  formatTimeRange,
  getBookingStatus,
} from "./amenityUtils";

interface AmenityCalendarViewProps {
  onViewDetails: (booking: IAmenityBooking) => void;
}

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * My bookings across every amenity (no amenity picker). Dots come from the
 * my-bookings list (calendar-overview-my only works per amenity); the right
 * panel lists my bookings on the picked day for all amenities.
 */
const AmenityCalendarView = ({ onViewDetails }: AmenityCalendarViewProps) => {
  const [monthStart, setMonthStart] = useState(() => startOfMonth(new Date()));
  const [pickedDate, setSelectedDate] = useState(formatIsoDay(new Date()));
  const month = buildCalendarMonth(monthStart);

  const { data: allData, isFetching: isCalendarFetching } =
    useGetMyAmenityBookingsQuery(MY_BOOKINGS_ARGS, {
      refetchOnMountOrArgChange: true,
    });

  const bookingsPerDay = new Map<string, number>();
  (allData?.data?.data ?? [])
    .filter((booking) => getBookingStatus(booking) !== "Cancelled")
    .forEach((booking) => {
      const isoDay = booking.booking_date.slice(0, 10);
      bookingsPerDay.set(isoDay, (bookingsPerDay.get(isoDay) ?? 0) + 1);
    });

  const monthDays = month.days.map((day) => toIsoDay(month.key, day));
  const bookedDaysInMonth = monthDays.filter((isoDay) =>
    bookingsPerDay.has(isoDay)
  );
  const monthBookingCount = bookedDaysInMonth.reduce(
    (sum, isoDay) => sum + (bookingsPerDay.get(isoDay) ?? 0),
    0
  );

  // Only days with my bookings can be picked. If the picked day has none
  // (e.g. today on first load, or after switching month), fall back to the
  // first booked day of the month on screen.
  const selectedDate = bookingsPerDay.has(pickedDate)
    ? pickedDate
    : bookedDaysInMonth[0];

  const { data: dayData, isFetching: isDayFetching } =
    useGetMyAmenityBookingsQuery(
      { date: selectedDate, per_page: MY_BOOKINGS_LIMIT },
      { skip: !selectedDate, refetchOnMountOrArgChange: true }
    );
  const dayBookings = (dayData?.data?.data ?? []).filter(
    (booking) => getBookingStatus(booking) !== "Cancelled"
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => setMonthStart((prev) => addMonths(prev, -1))}
            className="flex size-9 items-center justify-center rounded-lg bg-[#155dfc] text-white transition-colors hover:bg-[#0b4fd8] cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="text-center">
            <h3 className="text-lg font-bold text-slate-900">
              {month.longLabel}
            </h3>
            <p className="text-xs text-slate-500">
              {monthBookingCount > 0
                ? `${monthBookingCount} booking${
                    monthBookingCount > 1 ? "s" : ""
                  } this month`
                : "No bookings this month"}
            </p>
          </div>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => setMonthStart((prev) => addMonths(prev, 1))}
            className="flex size-9 items-center justify-center rounded-lg bg-[#155dfc] text-white transition-colors hover:bg-[#0b4fd8] cursor-pointer"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <div className="relative mt-5 grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
          {isCalendarFetching && (
            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-white/60">
              <SpinLoader label="" />
            </div>
          )}

          {WEEK_DAYS.map((day) => (
            <div
              key={day}
              className="pb-1 text-xs sm:text-sm font-semibold text-slate-900"
            >
              {day}
            </div>
          ))}

          {Array.from({ length: month.leadingBlanks }).map((_, idx) => (
            <div key={`empty-${idx}`} />
          ))}

          {month.days.map((day) => {
            const isoDay = toIsoDay(month.key, day);
            const isSelected = selectedDate === isoDay;
            const hasBooking = bookingsPerDay.has(isoDay);
            return (
              <button
                key={isoDay}
                type="button"
                disabled={!hasBooking}
                onClick={() => setSelectedDate(isoDay)}
                aria-pressed={isSelected}
                className={cn(
                  "relative flex h-11 sm:h-12 flex-col items-center justify-center rounded-xl text-sm font-medium transition-all",
                  isSelected
                    ? "bg-[#155dfc] text-white shadow-md shadow-blue-500/30 cursor-pointer"
                    : hasBooking
                    ? "bg-[#dbe7ff] text-[#155dfc] hover:bg-[#c7d9ff] cursor-pointer"
                    : "bg-[#eef2f9] text-slate-400 cursor-not-allowed"
                )}
              >
                <span className="leading-none">{day}</span>
                {hasBooking && (
                  <span className="mt-1 size-1.5 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-900">
          <span className="size-2.5 rounded-full bg-amber-500" />
          My Booking
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              My Bookings
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {selectedDate
                ? formatBookingDate(selectedDate)
                : `No bookings in ${month.longLabel}`}
            </p>
          </div>
          {selectedDate && !isDayFetching && dayBookings.length > 0 && (
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#155dfc]">
              {dayBookings.length}
            </span>
          )}
        </div>

        {!selectedDate ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 py-10 text-center">
            <CalendarX2 className="size-8 text-slate-300" />
            <p className="mt-2 text-sm font-medium text-slate-900">
              Nothing booked this month
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Days with a booking are highlighted on the calendar.
            </p>
          </div>
        ) : isDayFetching ? (
          <div className="py-10 flex justify-center">
            <SpinLoader label="" />
          </div>
        ) : dayBookings.length === 0 ? (
          <p className="mt-5 text-sm text-slate-500">
            No bookings on this date.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {dayBookings.map((booking) => {
              const status = getBookingStatus(booking);
              const image = booking.amenity?.amenity_image;
              return (
                <button
                  key={booking.id}
                  type="button"
                  onClick={() => onViewDetails(booking)}
                  className="group flex w-full items-stretch gap-3 rounded-xl border border-slate-200 p-2.5 text-left transition-colors hover:border-[#155dfc]/40 hover:bg-slate-50/60 cursor-pointer"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    {image ? (
                      <img
                        src={image}
                        alt={booking.amenity?.amenity_name ?? ""}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-400">
                        <ImageOff className="size-5" />
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {booking.amenity?.amenity_name ?? ""}
                      </p>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          STATUS_TAG_CLASS[status]
                        )}
                      >
                        {status}
                      </span>
                    </div>
                    {booking.event_title && (
                      <p className="truncate text-xs text-slate-600">
                        {booking.event_title}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="size-3.5 text-slate-400" />
                        {formatBookingDate(booking.booking_date.slice(0, 10))}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5 text-slate-400" />
                        {formatTimeRange(booking.start_time, booking.end_time)}
                      </span>
                    </div>
                  </div>

                  <ChevronRight className="size-4 shrink-0 self-center text-slate-400 transition-colors group-hover:text-[#155dfc]" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AmenityCalendarView;
