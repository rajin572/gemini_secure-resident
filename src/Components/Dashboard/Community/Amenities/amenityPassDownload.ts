import { IAmenityBooking } from "@/types";
import { formatBookingDate, formatTimeRange } from "./amenityUtils";

const csvCell = (value: string | number) =>
  `"${String(value).replace(/"/g, '""')}"`;

/** Downloads the booking's guest passes as a CSV file. */
export const downloadBookingPasses = (
  booking: IAmenityBooking,
  amenityName: string
) => {
  const header = ["Guest", "Pass Code", "Amenity", "Date", "Time", "Used"];
  const rows = (booking.passes ?? []).map((pass) => [
    pass.guest_number,
    pass.pass_code,
    amenityName,
    formatBookingDate(booking.booking_date),
    formatTimeRange(booking.start_time, booking.end_time),
    pass.is_used ? "Yes" : "No",
  ]);
  const csv = [header, ...rows]
    .map((row) => row.map(csvCell).join(","))
    .join("\n");

  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" })
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `amenity-passes-${booking.booking_date}-${booking.id}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};
