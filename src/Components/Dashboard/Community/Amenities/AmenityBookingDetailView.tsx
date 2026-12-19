import { useState } from "react";
import { Download, QrCode, Receipt } from "lucide-react";
import CommunityBackButton from "../shared/CommunityBackButton";
import AmenityPaymentNotice from "./AmenityPaymentNotice";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { Button } from "@/Components/ui/button";
import { IAmenityBooking } from "@/types";
import { formatReceiptDateTime } from "@/utils/dateFormet";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import {
  useCancelAmenityBookingMutation,
  useGetAmenityBookingDetailsQuery,
} from "@/redux/features/amenity/amenityApi";
import {
  OFFICE_PAYMENT_ACCEPTED,
  formatBookingDate,
  formatJmd,
  formatPayByShort,
  formatTimeRange,
  getAmenityPricing,
  getBookingStart,
  getBookingStatus,
  getPayByDate,
  toAmount,
} from "./amenityUtils";
import { downloadBookingPasses } from "./amenityPassDownload";

interface AmenityBookingDetailViewProps {
  bookingId: number;
  listBooking?: IAmenityBooking;
  onBack: () => void;
  onShowQrPass: (booking: IAmenityBooking) => void;
  onCancelled: () => void;
}

const InfoRows = ({ rows }: { rows: Array<{ label: string; value: string }> }) => (
  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 divide-y divide-slate-200/80 text-xs">
    {rows.map((row) => (
      <div
        key={row.label}
        className="flex items-center justify-between gap-4 px-4 py-3"
      >
        <span className="text-slate-500">{row.label}</span>
        <span className="font-semibold text-black text-right">{row.value}</span>
      </div>
    ))}
  </div>
);

const AmenityBookingDetailView = ({
  bookingId,
  listBooking,
  onBack,
  onShowQrPass,
  onCancelled,
}: AmenityBookingDetailViewProps) => {
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);
  const [isOfficeInfoOpen, setIsOfficeInfoOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  const { data, isFetching } = useGetAmenityBookingDetailsQuery(bookingId, {
    refetchOnMountOrArgChange: true,
  });
  const [cancelBooking] = useCancelAmenityBookingMutation();

  const booking = data?.data ?? listBooking;

  if (!booking) {
    return (
      <div className="space-y-6">
        <CommunityBackButton label="Back to My Bookings" onClick={onBack} />
        {isFetching ? (
          <div className="py-20 flex justify-center">
            <SpinLoader />
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-slate-500">
            Booking not found.
          </div>
        )}
      </div>
    );
  }

  const status = getBookingStatus(booking);
  const isPaymentPending = status === "Payment Pending";
  // Confirmed (paid) bookings can't be cancelled; only pending ones can.
  const canCancel = isPaymentPending;
  const amenityName =
    booking.amenity?.amenity_name ?? listBooking?.amenity?.amenity_name ?? "";
  const location =
    booking.amenity?.location ?? listBooking?.amenity?.location ?? "";
  const officeLocation =
    booking.amenity?.office_payment_location ||
    listBooking?.amenity?.office_payment_location ||
    "";
  const officeHours =
    booking.amenity?.office_payment_hours ||
    listBooking?.amenity?.office_payment_hours ||
    "";
  const officeInfo = [officeLocation, officeHours].filter(Boolean).join(", ");
  const officeDetails = officeInfo ? ` (${officeInfo})` : "";
  const bookingDuration =
    booking.amenity?.booking_duration ?? listBooking?.amenity?.booking_duration;
  const pricing = getAmenityPricing(booking);
  const passes = booking.passes ?? [];
  const payByLabel = isPaymentPending
    ? formatPayByShort(
        getPayByDate(
          new Date(booking.created_at),
          getBookingStart(booking.booking_date, booking.start_time),
          booking.amenity?.pay_by_deadline_hours ??
            listBooking?.amenity?.pay_by_deadline_hours,
          booking.payment_due_at
        )
      )
    : undefined;

  const handleConfirmCancel = async (record: IAmenityBooking) => {
    const res = await tryCatchWrapper(
      cancelBooking,
      { params: { id: record.id } },
      { toastLoadingMessage: "Cancelling reservation..." }
    );
    if (res?.success) {
      setConfirmCancelOpen(false);
      onCancelled();
    }
  };

  // A completed booking's passes can no longer be used.
  const isCompleted = status === "Completed";
  const disabledButton =
    "inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-400 cursor-not-allowed";
  const outlineButton =
    "inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 cursor-pointer";
  const infoItems = [
    { label: "Event Title", value: booking.event_title },
    { label: "Date", value: formatBookingDate(booking.booking_date) },
    {
      label: "Time",
      value: formatTimeRange(booking.start_time, booking.end_time),
    },
    { label: "Guests", value: `${booking.attendees} Guests` },
  ];

  return (
    <div className="space-y-6">
      <CommunityBackButton label="Back to My Bookings" onClick={onBack} />

      <div className="max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="bg-[#071e46] px-6 py-6 text-white">
          <div className="min-w-0">
            {isPaymentPending ? (
              <p className="text-sm font-semibold text-[#fbb32f]">
                Payment Pending · Pay by {payByLabel}
              </p>
            ) : (
              <p className="text-sm font-semibold text-white">{status}</p>
            )}
            <h2 className="mt-1.5 text-xl sm:text-2xl font-semibold text-white">
              {amenityName}
            </h2>
            {location && <p className="mt-1 text-sm text-white">{location}</p>}
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-slate-200 pb-4">
            {infoItems.map((item) => (
              <div key={item.label}>
                <p className="text-sm text-slate-900">{item.label}</p>
                <p className="text-sm font-semibold text-slate-900 break-words">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-4">
                <span>
                  Rental Charge
                  {bookingDuration ? ` (${bookingDuration} hrs)` : ""}
                </span>
                <span>{formatJmd(pricing.rental)}</span>
              </div>
              {pricing.showBond && (
                <div className="flex items-center justify-between gap-4">
                  <span>Refundable Security Bond</span>
                  <span>{formatJmd(pricing.bond)}</span>
                </div>
              )}
            </div>
            <div className="mt-2 flex items-center justify-between gap-4 border-t border-slate-200 pt-2.5 font-semibold">
              <span>
                {isPaymentPending
                  ? "Total Amount Due · Pay at Office"
                  : "Total Amount"}
              </span>
              <span className="font-mono">{formatJmd(pricing.total)}</span>
            </div>
          </div>

          {isPaymentPending && (
            <AmenityPaymentNotice>
              Pay {formatJmd(pricing.total)} at the office{officeDetails} by{" "}
              {payByLabel}. Your Access QR Pass activates as soon as staff
              record the payment.
            </AmenityPaymentNotice>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {isPaymentPending ? (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsOfficeInfoOpen(true)}
                  className={outlineButton}
                >
                  Office Location &amp; Hours
                </button>

                <button
                  type="button"
                  disabled
                  title="Your QR Pass is issued once payment is recorded"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-400 cursor-not-allowed"
                >
                  <QrCode className="size-4" />
                  <span>Show QR Pass</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                {passes.length > 0 && status !== "Cancelled" && (
                  <button
                    type="button"
                    disabled={isCompleted}
                    title={isCompleted ? "This booking is completed" : undefined}
                    onClick={() => downloadBookingPasses(booking, amenityName)}
                    className={
                      isCompleted
                        ? disabledButton
                        : "inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#16a34a] hover:bg-[#15803d] px-4 text-sm font-medium text-white transition-colors cursor-pointer"
                    }
                  >
                    <Download className="size-4" />
                    <span>Download Passes</span>
                  </button>
                )}

                {booking.payment_status === "paid" && (
                  <button
                    type="button"
                    onClick={() => setIsReceiptOpen(true)}
                    className={outlineButton}
                  >
                    <Receipt className="size-4" />
                    <span>View Payment Receipt</span>
                  </button>
                )}

                {passes.length > 0 && status !== "Cancelled" && (
                  <button
                    type="button"
                    disabled={isCompleted}
                    title={isCompleted ? "This booking is completed" : undefined}
                    onClick={() => onShowQrPass(booking)}
                    className={isCompleted ? disabledButton : outlineButton}
                  >
                    <QrCode className="size-4" />
                    <span>Show QR Pass</span>
                  </button>
                )}
              </div>
            )}

            {canCancel && (
              <button
                type="button"
                onClick={() => setConfirmCancelOpen(true)}
                className="inline-flex h-9 items-center rounded-lg bg-[#e7000b] hover:bg-[#c10007] px-4 text-sm font-medium text-white transition-colors cursor-pointer"
              >
                Cancel Booking
              </button>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal<IAmenityBooking>
        open={confirmCancelOpen}
        onCancel={() => setConfirmCancelOpen(false)}
        currentRecord={booking}
        onConfirm={handleConfirmCancel}
        title="Cancel Amenity Booking"
        description={`Are you sure you want to cancel "${booking.event_title}" at ${amenityName}?`}
        confirmText="Cancel Booking"
        cancelText="Keep Booking"
        variant="danger"
        iconPreset="cancel"
      />

      <ReusableModal
        open={isOfficeInfoOpen}
        onOpenChange={setIsOfficeInfoOpen}
        maxWidth="sm:max-w-[440px]"
        className="bg-white text-black border-slate-200 rounded-2xl p-6"
        title="Office Location & Hours"
        description="Pay your amenity booking in person at the management office."
        footer={
          <div className="flex items-center justify-end w-full">
            <Button
              type="button"
              onClick={() => setIsOfficeInfoOpen(false)}
              className="bg-[#0d5ef4] hover:bg-[#0b52d6] text-white"
            >
              Got it
            </Button>
          </div>
        }
      >
        <InfoRows
          rows={[
            { label: "Where to pay", value: officeLocation },
            { label: "Office hours", value: officeHours },
            { label: "Accepted", value: OFFICE_PAYMENT_ACCEPTED },
            { label: "Amount due", value: formatJmd(pricing.total) },
            ...(payByLabel ? [{ label: "Pay by", value: payByLabel }] : []),
          ]}
        />
      </ReusableModal>

      <ReusableModal
        open={isReceiptOpen}
        onOpenChange={setIsReceiptOpen}
        maxWidth="sm:max-w-[440px]"
        className="bg-white text-black border-slate-200 rounded-2xl p-6"
        title="Payment Receipt"
        description={`${amenityName} · ${formatBookingDate(booking.booking_date)}`}
        footer={
          <div className="flex items-center justify-end w-full">
            <Button
              type="button"
              onClick={() => setIsReceiptOpen(false)}
              className="bg-[#0d5ef4] hover:bg-[#0b52d6] text-white"
            >
              Close
            </Button>
          </div>
        }
      >
        <InfoRows
          rows={[
            { label: "Receipt No.", value: booking.receipt_no ?? "" },
            {
              label: "Amount Paid",
              value: formatJmd(
                booking.amount_received
                  ? toAmount(booking.amount_received)
                  : pricing.total
              ),
            },
            {
              label: "Payment Method",
              value:
                booking.offline_payment_type || booking.payment_method || "",
            },
            {
              label: "Paid At",
              value: booking.paid_at
                ? formatReceiptDateTime(booking.paid_at)
                : "",
            },
          ]}
        />
      </ReusableModal>
    </div>
  );
};

export default AmenityBookingDetailView;
