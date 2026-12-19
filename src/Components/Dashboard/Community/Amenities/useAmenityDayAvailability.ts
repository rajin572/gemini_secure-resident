import { useMemo } from "react";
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

/** Day-level availability of one amenity for one month (calendar overview + blocked dates). */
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
      map.set(day.date, {
        state: getDayState(day),
        reason: day.block_reason ?? undefined,
      });
    });
    blockedData?.data?.data?.forEach((blocked) => {
      map.set(blocked.blocked_date, {
        state: "blocked",
        reason: blocked.reason ?? map.get(blocked.blocked_date)?.reason,
      });
    });
    return map;
  }, [overviewData, blockedData]);

  const isUnavailable = (isoDay: string) => {
    const state = days.get(isoDay)?.state;
    return state === "booked" || state === "blocked";
  };

  return {
    days,
    isUnavailable,
    isFetching: isOverviewFetching || isBlockedFetching,
  };
};

export default useAmenityDayAvailability;
