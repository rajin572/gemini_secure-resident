import { addHours, format, isBefore, parse } from "date-fns";
import { IAmenity, IAmenityBooking, TBookingStatus } from "@/types";

export const AMENITY_LIST_LIMIT = 50;
export const MY_BOOKINGS_LIMIT = 50;
export const BLOCKED_DATES_LIMIT = 100;
export const DEFAULT_PAY_BY_HOURS = 48;
export const AMENITY_CURRENCY = "jmd";
export const OFFICE_PAYMENT_ACCEPTED = "Cash · Bank Transfer · Cheque";

/** `offline_payment_type` values accepted by POST /v1/amenity-bookings. */
export const OFFLINE_PAYMENT_TYPE_OPTIONS = [
  { value: "cash", label: "Cash" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "cheque", label: "Cheque" },
];

/** Shared so the Community page tab count reuses the same cached request. */
export const MY_BOOKINGS_ARGS = { page: 1, per_page: MY_BOOKINGS_LIMIT };

export const AMENITY_LIST_ARGS = {
  page: 1,
  per_page: AMENITY_LIST_LIMIT,
  status: "active",
};

const DIRECT_RENTAL_PRICING = "direct rental charge";

type TPricedRecord = Pick<
  IAmenity,
  "pricing_type" | "rental_fee" | "security_money"
>;

export const toAmount = (value?: string | number | null) => {
  const amount = Number(value ?? 0);
  return Number.isFinite(amount) ? amount : 0;
};

export const formatJmd = (amount: number) =>
  `JMD $${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

/** "Direct Rental Charge" amenities only charge the rental fee (no bond). */
export const isDirectRental = (pricingType?: string | null) =>
  (pricingType ?? "").trim().toLowerCase() === DIRECT_RENTAL_PRICING;

export const getAmenityPricing = (record: TPricedRecord) => {
  const showBond = !isDirectRental(record.pricing_type);
  const rental = toAmount(record.rental_fee);
  const bond = showBond ? toAmount(record.security_money) : 0;
  return { rental, bond, showBond, total: rental + bond };
};

export const getAmenityImageLabel = (
  amenity: Pick<IAmenity, "category" | "amenity_type" | "amenity_name">
) => amenity.category || amenity.amenity_type || amenity.amenity_name;

/** "09:00:00" or "09:10" → "9:00 AM" */
export const formatSlotTime = (time?: string | null) => {
  if (!time) return "";
  const parsed = parse(time.slice(0, 5), "HH:mm", new Date());
  return Number.isNaN(parsed.getTime()) ? time : format(parsed, "h:mm a");
};

export const formatTimeRange = (start?: string | null, end?: string | null) =>
  [formatSlotTime(start), formatSlotTime(end)].filter(Boolean).join(" – ");

/** "09:00:00" → "09:00", the format the booking endpoint expects. */
export const toHourMinute = (time: string) => time.slice(0, 5);

export const parseIsoDay = (isoDay: string) => new Date(`${isoDay}T00:00:00`);

export const formatBookingDate = (isoDay?: string | null) =>
  isoDay ? format(parseIsoDay(isoDay), "EEE, d MMM yyyy") : "";

export const getBookingStart = (isoDay: string, time?: string | null) => {
  const start = parseIsoDay(isoDay);
  if (time) {
    const [hours, minutes] = time.split(":").map(Number);
    start.setHours(hours || 0, minutes || 0, 0, 0);
  }
  return start;
};

/** True once a slot's start time on `isoDay` has passed (today's earlier slots). */
export const hasSlotStarted = (isoDay: string, startTime?: string | null) =>
  !!startTime && getBookingStart(isoDay, startTime).getTime() <= Date.now();

export const getBookingStatus = (booking: IAmenityBooking): TBookingStatus => {
  const status = booking.booking_status?.toLowerCase();
  if (status === "cancelled" || status === "canceled" || status === "rejected")
    return "Cancelled";
  if (status === "completed") return "Completed";
  if (booking.payment_status?.toLowerCase() === "unpaid")
    return "Payment Pending";
  return "Upcoming";
};

export const getBookingCode = (booking: IAmenityBooking) =>
  booking.booking_reference || `#${booking.id}`;

/** Backend due date if given, else creation + hold hours, capped at the event start. */
export const getPayByDate = (
  createdAt: Date,
  eventStart: Date,
  holdHours?: number | null,
  dueAt?: string | null
) => {
  if (dueAt) return new Date(dueAt);
  const heldUntil = addHours(createdAt, holdHours ?? DEFAULT_PAY_BY_HOURS);
  return isBefore(eventStart, heldUntil) ? eventStart : heldUntil;
};

/** e.g. "Mon, 26 Oct 2026 · 9:00 AM" */
export const formatPayByLong = (date: Date) =>
  format(date, "EEE, d MMM yyyy · h:mm a");

/** e.g. "Mon, 26 Oct, 9:00 AM" */
export const formatPayByShort = (date: Date) =>
  format(date, "EEE, d MMM, h:mm a");

/** Status pill colours shared by My Bookings and Calendar View. */
export const STATUS_TAG_CLASS: Record<TBookingStatus, string> = {
  Upcoming: "bg-green-50 text-green-700",
  "Payment Pending": "bg-amber-50 text-amber-700",
  Cancelled: "bg-red-50 text-red-600",
  Completed: "bg-slate-100 text-slate-700",
};
