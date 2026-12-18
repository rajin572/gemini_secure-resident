import { format, setHours, setMinutes, subDays } from "date-fns";

/** How long an unpaid "Pay Later" reservation is held before release. */
export const PAY_LATER_HOLD_HOURS = 48;

// TODO: replace with management-office details from the API once available.
export const AMENITY_OFFICE_INFO = {
  whereToPay: "Management Office · PPV1 Clubhouse Front Desk",
  officeHours: "Mon – Sat · 8:00 AM – 5:00 PM",
  officeHoursShort: "Mon – Sat, 8 AM – 5 PM",
  accepted: "Cash · Bank Transfer · Cheque",
};

/** Office payments are due two days before the event, at 9:00 AM. */
export const getPayByDate = (eventDate: Date) =>
  setMinutes(setHours(subDays(eventDate, 2), 9), 0);

/** e.g. "Mon, 26 Oct 2026 · 9:00 AM" */
export const formatPayByLong = (date: Date) =>
  format(date, "EEE, d MMM yyyy · h:mm a");

/** e.g. "Mon, 26 Oct, 9:00 AM" */
export const formatPayByShort = (date: Date) => format(date, "EEE, d MMM, h:mm a");

export const formatJmd = (amount: number) => `JMD $${amount.toLocaleString()}`;
