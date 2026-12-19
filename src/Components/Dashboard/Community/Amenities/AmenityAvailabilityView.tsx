import { useState } from "react";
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

const LEGEND = [
  { label: "Available", dot: "bg-green-500", text: "text-green-700" },
  { label: "Partially Booked", dot: "bg-amber-500", text: "text-amber-700" },
  { label: "Booked", dot: "bg-red-500", text: "text-red-600" },
  { label: "Blocked", dot: "bg-slate-400", text: "text-slate-600" },
];

const AmenityAvailabilityView = ({
  amenity,
  onBack,
  onReserveSlot,
}: AmenityAvailabilityViewProps) => {
  const months = getBookableMonths(amenity.advance_booking_limit);
  const [monthKey, setMonthKey] = useState(months[0].key);
  const [selectedDate, setSelectedDate] = useState(formatIsoDay(new Date()));
  const month = months.find((item) => item.key === monthKey) ?? months[0];

  const { days, isSlotBlocked } = useAmenityDayAvailability(
    amenity.id,
    month.key
  );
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

      <div className="max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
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

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-medium">
            {LEGEND.map((item) => (
              <span
                key={item.label}
                className={cn("inline-flex items-center gap-1.5", item.text)}
              >
                <span className={cn("size-2 rounded-full", item.dot)} />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-900">
                {month.longLabel}
              </p>
              <div className="inline-flex flex-wrap items-center gap-1">
                {months.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setMonthKey(item.key)}
                    className={cn(
                      "rounded-md px-2 py-1 text-xs font-medium transition-colors cursor-pointer",
                      item.key === monthKey
                        ? "bg-[#0f172a] text-white"
                        : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                    )}
                  >
                    {item.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1.5 text-center">
              {Array.from({ length: month.leadingBlanks }).map((_, idx) => (
                <div key={`empty-${idx}`} />
              ))}
              {month.days.map((day) => {
                const isoDay = toIsoDay(month.key, day);
                const info = days.get(isoDay);
                const isOutside = isOutsideBookingWindow(
                  parseIsoDay(isoDay),
                  amenity.advance_booking_limit
                );
                const isSelected = selectedDate === isoDay;
                // Only past days / days beyond the booking limit are disabled.
                const isDisabled = isOutside;
                return (
                  <button
                    key={isoDay}
                    type="button"
                    disabled={isDisabled}
                    title={info?.reason}
                    onClick={() => setSelectedDate(isoDay)}
                    className={cn(
                      "h-9 rounded-md border text-xs font-medium transition-colors",
                      isSelected
                        ? "border-[#155dfc] bg-[#155dfc] text-white"
                        : isOutside
                        ? "border-transparent bg-white text-slate-300 cursor-not-allowed"
                        : info?.state === "blocked"
                        ? "border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
                        : info?.state === "booked"
                        ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                        : info?.state === "partial"
                        ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 cursor-pointer"
                        : "border-transparent bg-green-50/70 text-slate-900 hover:bg-green-100/70 cursor-pointer"
                    )}
                  >
                    {day}
                  </button>
                );
              })}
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
                        <span className="inline-flex h-7 shrink-0 items-center rounded-md bg-slate-100 px-3 text-xs font-medium text-slate-900">
                          {isSlotBlockedHere
                            ? "Blocked"
                            : isBooked
                            ? "Booked"
                            : isStarted
                            ? "Time Passed"
                            : "Unavailable"}
                        </span>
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
