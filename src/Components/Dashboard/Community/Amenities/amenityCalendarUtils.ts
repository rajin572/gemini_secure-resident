import {
  addDays,
  addMonths,
  format,
  getDay,
  getDaysInMonth,
  isAfter,
  isBefore,
  startOfDay,
  startOfMonth,
} from "date-fns";

export interface IAmenityCalendarMonth {
  key: string;
  shortLabel: string;
  longLabel: string;
  leadingBlanks: number;
  days: number[];
}

export const toMonthKey = (date: Date) => format(date, "yyyy-MM");

export const toIsoDay = (monthKey: string, day: number) =>
  `${monthKey}-${String(day).padStart(2, "0")}`;

export const formatIsoDay = (date: Date) => format(date, "yyyy-MM-dd");

export const buildCalendarMonth = (date: Date): IAmenityCalendarMonth => {
  const first = startOfMonth(date);
  return {
    key: toMonthKey(first),
    shortLabel: format(first, "MMM"),
    longLabel: format(first, "MMMM yyyy"),
    leadingBlanks: getDay(first),
    days: Array.from({ length: getDaysInMonth(first) }, (_, i) => i + 1),
  };
};

export const getLastBookableDay = (advanceLimitDays: number) =>
  addDays(startOfDay(new Date()), Math.max(advanceLimitDays, 0));

/** Months from this month up to the one holding the last bookable day. */
export const getBookableMonths = (advanceLimitDays: number) => {
  const lastMonth = startOfMonth(getLastBookableDay(advanceLimitDays));
  const months: IAmenityCalendarMonth[] = [];
  for (
    let cursor = startOfMonth(new Date());
    !isAfter(cursor, lastMonth);
    cursor = addMonths(cursor, 1)
  ) {
    months.push(buildCalendarMonth(cursor));
  }
  return months;
};

export const isOutsideBookingWindow = (
  date: Date,
  advanceLimitDays: number
) => {
  const day = startOfDay(date);
  return (
    isBefore(day, startOfDay(new Date())) ||
    isAfter(day, getLastBookableDay(advanceLimitDays))
  );
};
