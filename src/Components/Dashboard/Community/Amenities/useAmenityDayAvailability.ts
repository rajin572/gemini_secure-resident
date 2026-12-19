import { useCallback, useMemo } from "react";
import {
  useGetAmenityBlockedDatesQuery,
  useGetAmenityCalendarOverviewQuery,
} from "@/redux/features/amenity/amenityApi";
import { IAmenityCalendarDay } from "@/types";
import { BLOCKED_DATES_LIMIT } from "./amenityUtils";

export type TAmenityDayState = "available" | "partial" | "booked" | "blocked";

export interface IAmenityDayInfo {
  state: TAmenityDayState;
  reason?: string;
}

const getDayState = (day?: IAmenityCalendarDay): TAmenityDayState => {
  if (!day) return "available";
  if (day.is_fully_booked || day.available_slots <= 0) return "booked";
  if (day.booked_slots > 0 || day.blocked_slots > 0) return "partial";
  return "available";
};

/** Compare slot names loosely: case, spacing and –/- differences ignored. */
const normalizeSlot = (value?: string | null) =>
  (value ?? "").toLowerCase().replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();

/** `blocked_date` may carry a time part ("2026-12-20T00:00:00.000000Z"); keep the day. */
const toIsoDay = (value: string) => value.slice(0, 10);

/**
 * Day-level availability of one amenity for one month (calendar overview +
 * blocked dates). The blocked-dates API wins: a date listed there is blocked
 * even when calendar-overview-all says it is available.
 */
const useAmenityDayAvailability = (amenityId: number, monthKey: string) => {
  const args = { id: amenityId, month: monthKey };
  const options = { skip: !amenityId, refetchOnMountOrArgChange: true };

  const { data: overviewData, isFetching: isOverviewFetching } =
    useGetAmenityCalendarOverviewQuery(args, options);
  const { data: blockedData, isFetching: isBlockedFetching } =
    useGetAmenityBlockedDatesQuery(
      { ...args, per_page: BLOCKED_DATES_LIMIT },
      options
    );

  const days = useMemo(() => {
    const map = new Map<string, IAmenityDayInfo>();
    overviewData?.data?.data?.forEach((day) => {
      map.set(toIsoDay(day.date), {
        state: getDayState(day),
        reason: day.block_reason ?? undefined,
      });
    });
    blockedData?.data?.data?.forEach((blocked) => {
      const isoDay = toIsoDay(blocked.blocked_date);
      map.set(isoDay, {
        state: "blocked",
        reason: blocked.reason ?? map.get(isoDay)?.reason,
      });
    });
    return map;
  }, [overviewData, blockedData]);

  /**
   * Days are never disabled for a block; the slot shows "Blocked" instead,
   * whatever the overview / details say (blocked-dates wins). An entry without
   * a slot_name blocks every slot of that day. The API's `slot_name` holds the
   * slot's label ("Afternoon (1:30 PM – 5:30 PM)"), so match name or label.
   */
  const isSlotBlocked = useCallback(
    (isoDay: string, slot: { slot_name: string; label?: string | null }) =>
      (blockedData?.data?.data ?? []).some((blocked) => {
        if (toIsoDay(blocked.blocked_date) !== isoDay) return false;
        const blockedSlot = normalizeSlot(blocked.slot_name);
        return (
          !blockedSlot ||
          blockedSlot === normalizeSlot(slot.slot_name) ||
          blockedSlot === normalizeSlot(slot.label)
        );
      }),
    [blockedData]
  );

  const isUnavailable = (isoDay: string) => {
    const state = days.get(isoDay)?.state;
    return state === "booked" || state === "blocked";
  };

  return {
    days,
    isUnavailable,
    isSlotBlocked,
    isFetching: isOverviewFetching || isBlockedFetching,
  };
};

export default useAmenityDayAvailability;
