import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CommunityBackButton from "../shared/CommunityBackButton";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IAmenity, IAmenitySlot } from "@/types";
import { cn } from "@/lib/utils";
import { useGetAmenityDetailsQuery } from "@/redux/features/amenity/amenityApi";
import {
  formatIsoDay,
  getBookableMonths,
  isOutsideBookingWindow,
  toIsoDay,
} from "./amenityCalendarUtils";
import {
  formatJmd,
  getAmenityPricing,
  hasSlotStarted,
  parseIsoDay,
} from "./amenityUtils";
import useAmenityDayAvailability from "./useAmenityDayAvailability";

interface AmenityAvailabilityViewProps {
  amenity: IAmenity;
  onBack: () => void;
  onReserveSlot: (isoDay: string, slot: IAmenitySlot) => void;
}

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Each bookable date is a coloured tile with a short word under the number;
// the legend below uses the same colours.
const DAY_STATES = [
  {
    state: "available",
    word: "Open",
    label: "All slots open",
    tile: "border-green-200 bg-[#ecfaf1] text-green-700 hover:border-green-300 hover:bg-[#dcf5e6]",
    dot: "bg-green-500",
  },
  {
    state: "partial",
    word: "Partial",
    label: "Some slots booked",
    tile: "border-amber-200 bg-[#fef5e2] text-amber-700 hover:border-amber-300 hover:bg-[#fdebc4]",
    dot: "bg-amber-500",
  },
  {
    state: "booked",
    word: "Full",
    label: "All slots booked",
    tile: "border-red-200 bg-[#feecec] text-red-600 hover:border-red-300 hover:bg-[#fcdada]",
    dot: "bg-red-500",
  },
  {
    state: "blocked",
    word: "Some Blocked",
    label: "Some slots blocked",
    // Dashed edge: only part of the day is blocked.
    tile: "border-dashed border-slate-400 bg-slate-100 text-slate-600 hover:bg-slate-200",
    dot: "bg-slate-400",
  },
] as const;

const DAY_STATE_BY_KEY = Object.fromEntries(
  DAY_STATES.map((item) => [item.state, item])
) as Record<string, (typeof DAY_STATES)[number]>;

const arrowClass =
  "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors";

const SLOT_STATUS_CLASS: Record<string, string> = {
  Blocked: "bg-slate-200 text-slate-600",
  Booked: "bg-red-50 text-red-600",
  "Time Passed": "bg-slate-100 text-slate-500",
  Unavailable: "bg-slate-100 text-slate-500",
};

const AmenityAvailabilityView = ({
  amenity,
  onBack,
  onReserveSlot,
}: AmenityAvailabilityViewProps) => {
  const months = getBookableMonths(amenity.advance_booking_limit);
  const [monthIndex, setMonthIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(formatIsoDay(new Date()));
  const month = months[Math.min(monthIndex, months.length - 1)];
  const canGoBack = monthIndex > 0;
  const canGoNext = monthIndex < months.length - 1;

  const { days, isSlotBlocked, isFetching: isDaysFetching } =
    useAmenityDayAvailability(amenity.id, month.key);
  const { data: detailData, isFetching: isSlotsFetching } =
    useGetAmenityDetailsQuery(
      { id: amenity.id, date: selectedDate },
      { refetchOnMountOrArgChange: true }
    );

  const slots = detailData?.data?.available_booking_slots ?? [];
  const pricing = getAmenityPricing(amenity);
  // Only dates outside the booking window are closed. Booked or blocked days
  // stay selectable; each slot shows Booked / Blocked / Time Passed.
  const isSelectedDateClosed = isOutsideBookingWindow(
    parseIsoDay(selectedDate),
    amenity.advance_booking_limit
  );

  return (
    <div className="space-y-6">
      <CommunityBackButton label="Back to Amenity Details" onClick={onBack} />

      <div className="max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Amenity Availability Calendar
            </h2>
            <p className="mt-0.5 text-sm text-slate-900">
              Select a date and time to check availability ·{" "}
              {amenity.amenity_name}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                aria-label="Previous month"
                disabled={!canGoBack}
                onClick={() => setMonthIndex((prev) => prev - 1)}
                className={cn(
                  arrowClass,
                  canGoBack
                    ? "bg-[#155dfc] text-white hover:bg-[#0b4fd8] cursor-pointer"
                    : "bg-[#eef2f9] text-slate-400 cursor-not-allowed"
                )}
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="text-center">
                <h3 className="text-lg font-bold text-slate-900">
                  {month.longLabel}
                </h3>
                <p className="text-xs text-slate-500">
                  Tap a date to see its slots
                </p>
              </div>
              <button
                type="button"
                aria-label="Next month"
                disabled={!canGoNext}
                onClick={() => setMonthIndex((prev) => prev + 1)}
                className={cn(
                  arrowClass,
                  canGoNext
                    ? "bg-[#155dfc] text-white hover:bg-[#0b4fd8] cursor-pointer"
                    : "bg-[#eef2f9] text-slate-400 cursor-not-allowed"
                )}
              >
                <ChevronRight className="size-5" />
              </button>
            </div>

            <div className="relative mt-5 grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
              {isDaysFetching && (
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
                const info = days.get(isoDay);
                // Only past days / days beyond the booking limit are disabled.
                const isOutside = isOutsideBookingWindow(
                  parseIsoDay(isoDay),
                  amenity.advance_booking_limit
                );
                const isSelected = selectedDate === isoDay;
                const dayState = DAY_STATE_BY_KEY[info?.state ?? "available"];
                return (
                  <button
                    key={isoDay}
                    type="button"
                    disabled={isOutside}
                    title={
                      isOutside
                        ? "Not bookable"
                        : info?.reason ?? dayState.label
                    }
                    onClick={() => setSelectedDate(isoDay)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex h-12 sm:h-14 flex-col items-center justify-center gap-1 rounded-xl border px-0.5 transition-all",
                      isOutside
                        ? "border-transparent bg-[#f3f5fa] text-slate-300 cursor-not-allowed"
                        : isSelected
                        ? "border-[#155dfc] bg-[#155dfc] text-white shadow-lg shadow-blue-500/30 cursor-pointer"
                        : cn(dayState.tile, "cursor-pointer")
                    )}
                  >
                    <span className="text-sm sm:text-[15px] font-semibold leading-none">
                      {day}
                    </span>
                    {!isOutside && (
                      <span
                        className={cn(
                          "max-w-full truncate text-[9px] sm:text-[10px] font-medium leading-none",
                          isSelected ? "text-white/90" : "opacity-90"
                        )}
                      >
                        {dayState.word}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs font-medium text-slate-700">
              {DAY_STATES.map((item) => (
                <span
                  key={item.state}
                  className="inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span
                    className={cn(
                      "size-2.5 shrink-0 rounded-full ring-2 ring-white",
                      item.dot
                    )}
                  />
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-900">
                Slots for <span className="font-mono">{selectedDate}</span>
              </p>
              <span className="font-mono text-xs font-semibold text-slate-900">
                Fee: {pricing.rental > 0 ? formatJmd(pricing.rental) : "Free"}
              </span>
            </div>

            {isSlotsFetching ? (
              <div className="py-10 flex justify-center">
                <SpinLoader label="" />
              </div>
            ) : slots.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                No slots available for this date.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                {slots.map((slot) => {
                  const isStarted = hasSlotStarted(
                    selectedDate,
                    slot.start_time
                  );
                  const isBooked = slot.is_available === false;
                  const isSlotBlockedHere = isSlotBlocked(selectedDate, slot);
                  const canReserve =
                    !isBooked &&
                    !isSlotBlockedHere &&
                    !isSelectedDateClosed &&
                    !isStarted;
                  return (
                    <div
                      key={slot.slot_name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {slot.slot_name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-900">
                          {amenity.booking_duration} Hours Duration ·{" "}
                          {slot.label}
                        </p>
                      </div>

                      {canReserve ? (
                        <button
                          type="button"
                          onClick={() => onReserveSlot(selectedDate, slot)}
                          className="h-8 shrink-0 rounded-md bg-[#155dfc] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#0b4fd8] cursor-pointer"
                        >
                          Reserve Slot
                        </button>
                      ) : (
                        (() => {
                          const status = isSlotBlockedHere
                            ? "Blocked"
                            : isBooked
                            ? "Booked"
                            : isStarted
                            ? "Time Passed"
                            : "Unavailable";
                          return (
                            <span
                              className={cn(
                                "inline-flex h-7 shrink-0 items-center rounded-md px-3 text-xs font-medium",
                                SLOT_STATUS_CLASS[status]
                              )}
                            >
                              {status}
                            </span>
                          );
                        })()
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmenityAvailabilityView;
