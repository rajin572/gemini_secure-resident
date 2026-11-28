import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { IAmenityItem, IAmenitySlot } from "@/types";
import { cn } from "@/lib/utils";

interface AmenityAvailabilityViewProps {
  amenity: IAmenityItem;
  onBack: () => void;
  onReserveSlot: (dateStr: string, slot: IAmenitySlot) => void;
}

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const OCTOBER_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const LEADING_EMPTY_CELLS = 4; // Oct 1, 2026 is Thursday

const AmenityAvailabilityView = ({
  amenity,
  onBack,
  onReserveSlot,
}: AmenityAvailabilityViewProps) => {
  const [selectedMonth, setSelectedMonth] = useState<"Aug" | "Oct">("Oct");
  const [selectedDay, setSelectedDay] = useState<number>(18);
  const bookedDays = new Set([24]);

  const formattedDate = `2026-${selectedMonth === "Oct" ? "10" : "08"}-${String(
    selectedDay
  ).padStart(2, "0")}`;

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#0d5ef4] transition-colors cursor-pointer"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to Amenity Details</span>
      </button>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Amenity Availability Calendar
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a date and time to check availability · {amenity.name}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-[#00a86b]">
              <span className="size-2 rounded-full bg-[#00a86b]" />
              Available
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#eb2222]">
              <span className="size-2 rounded-full bg-[#eb2222]" />
              Booked
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-900">
                {selectedMonth === "Oct" ? "October 2026" : "August 2026"}
              </p>

              <div className="inline-flex items-center gap-1.5">
                {(["Aug", "Oct"] as const).map((month) => (
                  <button
                    key={month}
                    type="button"
                    onClick={() => setSelectedMonth(month)}
                    className={cn(
                      "px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer",
                      selectedMonth === month
                        ? "bg-[#0b172a] text-white"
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
                  className="text-[11px] font-medium text-slate-400 py-1"
                >
                  {day}
                </div>
              ))}

              {Array.from({ length: LEADING_EMPTY_CELLS }).map((_, idx) => (
                <div key={`empty-${idx}`} />
              ))}

              {OCTOBER_DAYS.map((day) => {
                const isSelected = selectedDay === day;
                const isBooked = bookedDays.has(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={cn(
                      "h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                      isSelected
                        ? "bg-[#0d5ef4] text-white shadow-xs"
                        : isBooked
                        ? "bg-red-50 text-[#eb2222] border border-red-100"
                        : "bg-emerald-50/50 text-slate-800 hover:bg-emerald-100/60"
                    )}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <p className="font-bold text-slate-900">
                Slots for <span className="font-mono">{formattedDate}</span>
              </p>
              <span className="font-mono font-semibold text-slate-700">
                Fee: {amenity.feeLabel}
              </span>
            </div>

            <div className="space-y-3">
              {amenity.slots.map((slot) => {
                const isAvailable = slot.status === "Available";
                return (
                  <div
                    key={slot._id}
                    className="rounded-xl border border-slate-200/80 px-4 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900">
                        {slot.label}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {slot.durationLabel} · {slot.timeRange}
                      </p>
                    </div>

                    {isAvailable ? (
                      <button
                        type="button"
                        onClick={() => onReserveSlot(formattedDate, slot)}
                        className="h-8 rounded-lg bg-[#0d5ef4] hover:bg-[#0b52d6] px-4 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
                      >
                        Reserve Slot
                      </button>
                    ) : (
                      <span className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-4 inline-flex items-center text-xs font-semibold text-slate-400 shrink-0">
                        Reserved
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmenityAvailabilityView;
