import { useState } from "react";
import { addMonths } from "date-fns";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IAmenity, IAmenityBooking } from "@/types";
import { cn } from "@/lib/utils";
import {
  useGetAmenityMyCalendarQuery,
  useGetMyAmenityBookingsQuery,
} from "@/redux/features/amenity/amenityApi";
import {
  buildCalendarMonth,
  formatIsoDay,
  toIsoDay,
} from "./amenityCalendarUtils";
import {
  MY_BOOKINGS_LIMIT,
  formatTimeRange,
  getBookingStatus,
} from "./amenityUtils";

interface AmenityCalendarViewProps {
  amenities: IAmenity[];
  onViewDetails: (booking: IAmenityBooking) => void;
}

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [-1, 0, 1, 2].map((offset) =>
  buildCalendarMonth(addMonths(new Date(), offset))
);

const AmenityCalendarView = ({
  amenities,
  onViewDetails,
}: AmenityCalendarViewProps) => {
  const [pickedAmenityId, setAmenityId] = useState<number>();
  const amenityId = pickedAmenityId ?? amenities[0]?.id ?? 0;
  const [monthKey, setMonthKey] = useState(MONTHS[1].key);
  const [selectedDate, setSelectedDate] = useState(formatIsoDay(new Date()));
  const month = MONTHS.find((item) => item.key === monthKey) ?? MONTHS[1];

  const { data: calendarData, isFetching: isCalendarFetching } =
    useGetAmenityMyCalendarQuery(
      { id: amenityId, month: month.key },
      { skip: !amenityId, refetchOnMountOrArgChange: true }
    );
  const { data: dayData, isFetching: isDayFetching } =
    useGetMyAmenityBookingsQuery(
      { date: selectedDate, per_page: MY_BOOKINGS_LIMIT },
      { refetchOnMountOrArgChange: true }
    );

  const bookedDates = new Set(
    (calendarData?.data?.data ?? [])
      .filter((day) => day.has_my_booking)
      .map((day) => day.date)
  );
  const dayBookings = (dayData?.data?.data ?? []).filter(
    (booking) =>
      booking.amenity_id === amenityId &&
      getBookingStatus(booking) !== "Cancelled"
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-slate-900">
            {month.longLabel}
          </h3>
          <div className="inline-flex flex-wrap items-center gap-1.5">
            {MONTHS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setMonthKey(item.key)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  item.key === monthKey
                    ? "bg-[#0f172a] text-white"
                    : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                )}
              >
                {item.shortLabel} {item.key.slice(0, 4)}
              </button>
            ))}
          </div>
        </div>

        <ReuseFilterSelect
          className="mt-4"
          triggerClassName="h-9 w-full sm:w-72 bg-white border-slate-200 text-slate-900 text-sm"
          placeholder="Select amenity"
          value={amenityId ? String(amenityId) : undefined}
          onChange={(value) => setAmenityId(Number(value))}
          options={amenities.map((item) => ({
            value: String(item.id),
            label: item.amenity_name,
          }))}
        />

        <div className="relative mt-4 grid grid-cols-7 gap-x-1.5 gap-y-1.5 text-center">
          {isCalendarFetching && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60">
              <SpinLoader label="" />
            </div>
          )}

          {WEEK_DAYS.map((day) => (
            <div
              key={day}
              className="pb-1.5 text-xs font-medium text-slate-900"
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
            const hasBooking = bookedDates.has(isoDay);
            return (
              <button
                key={isoDay}
                type="button"
                onClick={() => setSelectedDate(isoDay)}
                className={cn(
                  "relative flex h-10 items-center justify-center rounded-lg border text-xs transition-colors cursor-pointer",
                  isSelected
                    ? "border-[#155dfc] bg-[#155dfc] text-white"
                    : hasBooking
                    ? "border-blue-200 bg-blue-50 text-[#155dfc]"
                    : "border-transparent text-slate-900 hover:bg-slate-50"
                )}
              >
                <span className={cn(hasBooking && "-translate-y-1")}>
                  {day}
                </span>
                {hasBooking && (
                  <span
                    className={cn(
                      "absolute bottom-2 size-1 rounded-full",
                      isSelected ? "bg-white" : "bg-[#155dfc]"
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <h3 className="text-lg font-semibold text-slate-900">
          My Bookings on <span className="font-mono">{selectedDate}</span>
        </h3>

        {isDayFetching ? (
          <div className="py-10 flex justify-center">
            <SpinLoader label="" />
          </div>
        ) : dayBookings.length === 0 ? (
          <p className="mt-5 text-sm text-slate-500">
            No bookings on this date.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {dayBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {booking.amenity?.amenity_name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-900">
                    {formatTimeRange(booking.start_time, booking.end_time)} ·{" "}
                    {getBookingStatus(booking)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onViewDetails(booking)}
                  className="h-7 shrink-0 rounded-md bg-[#0f172a] px-3 text-xs font-medium text-white transition-colors hover:bg-[#1e293b] cursor-pointer"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AmenityCalendarView;
