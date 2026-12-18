import { useState } from "react";
import { Download, QrCode } from "lucide-react";
import CommunityBackButton from "../shared/CommunityBackButton";
import AmenityPaymentNotice from "./AmenityPaymentNotice";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IAmenityBooking } from "@/types";
import { toast } from "sonner";
import { AMENITY_OFFICE_INFO, formatJmd } from "./amenityPaymentUtils";
// import { useCancelAmenityBookingMutation } from "@/redux/features/community/communityApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface AmenityBookingDetailViewProps {
  booking: IAmenityBooking;
  onBack: () => void;
  onShowQrPass: () => void;
  onPayOnline: () => void;
  onCancelled: () => void;
}

const AmenityBookingDetailView = ({
  booking,
  onBack,
  onShowQrPass,
  onPayOnline,
  onCancelled,
}: AmenityBookingDetailViewProps) => {
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);
  const [isOfficeInfoOpen, setIsOfficeInfoOpen] = useState(false);
  const isPaymentPending = booking.status === "Payment Pending";

  // TODO: wire to useCancelAmenityBookingMutation once the endpoint exists.
  // const [cancelBooking] = useCancelAmenityBookingMutation();

  const handleConfirmCancel = async (record: IAmenityBooking) => {
    // const res = await tryCatchWrapper(
    //   cancelBooking,
    //   { params: { bookingId: record._id } },
    //   { toastLoadingMessage: "Cancelling reservation..." }
    // );
    // if (res?.success) {
    //   setConfirmCancelOpen(false);
    //   onCancelled();
    // }
    toast.success(
      `Booking ${record.accessCode || record.eventTitle} cancelled`
    );
    setConfirmCancelOpen(false);
    onCancelled();
  };

  const outlineButton =
    "inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 cursor-pointer";
  const infoItems = [
    { label: "Event Title", value: booking.eventTitle },
    { label: "Date", value: booking.dateLabel },
    { label: "Time", value: booking.timeLabel },
    { label: "Guests", value: `${booking.guestsCount} Guests` },
  ];

  return (
    <div className="space-y-6">
      <CommunityBackButton label="Back to My Bookings" onClick={onBack} />

      <div className="max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#071e46] px-6 py-6 sm:pr-[98px] text-white">
          <div className="min-w-0">
            {isPaymentPending ? (
              <p className="text-sm font-semibold text-[#fbb32f]">
                Payment Pending
                {booking.payByLabel && ` · Pay by ${booking.payByLabel}`}
              </p>
            ) : (
              <p className="text-sm font-semibold text-[#93c5fd]">
                {booking.status}
              </p>
            )}
            <h2 className="mt-1.5 text-xl sm:text-2xl font-semibold text-white">
              {booking.amenityName}
            </h2>
            <p className="mt-1 text-sm text-white">{booking.location}</p>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-sm text-white">Access Code</p>
            <p className="text-lg font-mono font-semibold leading-6 text-white">
              {isPaymentPending ? "After payment" : booking.accessCode}
            </p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-slate-200 pb-4">
            {infoItems.map((item) => (
              <div key={item.label}>
                <p className="text-sm text-slate-900">{item.label}</p>
                <p className="text-sm font-semibold text-slate-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-4">
                <span>Rental Charge (4 hrs)</span>
                <span>{formatJmd(booking.rentalCharge)}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Refundable Security Bond</span>
                <span>{formatJmd(booking.securityBond)}</span>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between gap-4 border-t border-slate-200 pt-2.5 font-semibold">
              <span>
                {isPaymentPending
                  ? "Total Amount Due · Pay at Office"
                  : "Total Amount Paid"}
              </span>
              <span className="font-mono">{formatJmd(booking.totalPaid)}</span>
            </div>
          </div>

          {isPaymentPending && (
            <AmenityPaymentNotice>
              Pay {formatJmd(booking.totalPaid)} at the Management Office (
              {AMENITY_OFFICE_INFO.officeHoursShort})
              {booking.payByLabel && ` by ${booking.payByLabel}`}. Your Access
              QR Pass activates as soon as staff record the payment.
            </AmenityPaymentNotice>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {isPaymentPending ? (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onPayOnline}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#16a34a] hover:bg-[#15803d] px-4 text-sm font-medium text-white transition-colors cursor-pointer"
                >
                  <Download className="size-4" />
                  <span>Pay Online Now</span>
                </button>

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
                <button
                  type="button"
                  onClick={() =>
                    toast.info(`Downloading pass for ${booking.accessCode}...`)
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#16a34a] hover:bg-[#15803d] px-4 text-sm font-medium text-white transition-colors cursor-pointer"
                >
                  <Download className="size-4" />
                  <span>Download Passes</span>
                </button>

                <button
                  type="button"
                  onClick={() => toast.info("Opening payment receipt...")}
                  className={outlineButton}
                >
                  View Payment Receipt
                </button>

                <button
                  type="button"
                  onClick={onShowQrPass}
                  className={outlineButton}
                >
                  <QrCode className="size-4" />
                  <span>Show QR Pass</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setConfirmCancelOpen(true)}
              className="inline-flex h-9 items-center rounded-lg bg-[#e7000b] hover:bg-[#c10007] px-4 text-sm font-medium text-white transition-colors cursor-pointer"
            >
              Cancel Booking
            </button>
          </div>
        </div>
      </div>

      <ConfirmModal<IAmenityBooking>
        open={confirmCancelOpen}
        onCancel={() => setConfirmCancelOpen(false)}
        currentRecord={booking}
        onConfirm={handleConfirmCancel}
        title="Cancel Amenity Booking"
        description={`Are you sure you want to cancel "${booking.eventTitle}"${
          booking.accessCode ? ` (${booking.accessCode})` : ""
        } at ${booking.amenityName}?`}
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
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 divide-y divide-slate-200/80 text-xs">
          {[
            { label: "Where to pay", value: AMENITY_OFFICE_INFO.whereToPay },
            { label: "Office hours", value: AMENITY_OFFICE_INFO.officeHours },
            { label: "Accepted", value: AMENITY_OFFICE_INFO.accepted },
            { label: "Amount due", value: formatJmd(booking.totalPaid) },
            ...(booking.payByLabel
              ? [{ label: "Pay by", value: booking.payByLabel }]
              : []),
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 px-4 py-3"
            >
              <span className="text-slate-500">{row.label}</span>
              <span className="font-semibold text-black text-right">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </ReusableModal>
    </div>
  );
};

export default AmenityBookingDetailView;
