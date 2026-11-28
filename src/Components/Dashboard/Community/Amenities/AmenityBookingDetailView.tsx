import { useState } from "react";
import { ArrowLeft, Download, QrCode } from "lucide-react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { IAmenityBooking } from "@/types";
import { toast } from "sonner";
// import { useCancelAmenityBookingMutation } from "@/redux/features/community/communityApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface AmenityBookingDetailViewProps {
  booking: IAmenityBooking;
  onBack: () => void;
  onShowQrPass: () => void;
  onCancelled: () => void;
}

const AmenityBookingDetailView = ({
  booking,
  onBack,
  onShowQrPass,
  onCancelled,
}: AmenityBookingDetailViewProps) => {
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);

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
    toast.success(`Booking ${record.accessCode} cancelled`);
    setConfirmCancelOpen(false);
    onCancelled();
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#0d5ef4] transition-colors cursor-pointer"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to My Bookings</span>
      </button>

      <div className="max-w-3xl rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
        <div className="bg-[#071e46] px-6 py-5 text-white flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-[#93c5fd]">
              {booking.status}
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              {booking.amenityName}
            </h2>
            <p className="text-xs text-[#9fb3cf]">{booking.location}</p>
          </div>

          <div className="text-right">
            <p className="text-[11px] font-mono text-[#9fb3cf]">Access Code</p>
            <p className="text-base font-mono font-bold text-white mt-0.5">
              {booking.accessCode}
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <p className="text-slate-400">Event Title</p>
              <p className="font-bold text-slate-900 mt-1">
                {booking.eventTitle}
              </p>
            </div>
            <div>
              <p className="text-slate-400">Date</p>
              <p className="font-bold text-slate-900 mt-1">
                {booking.dateLabel}
              </p>
            </div>
            <div>
              <p className="text-slate-400">Time</p>
              <p className="font-bold text-slate-900 mt-1">
                {booking.timeLabel}
              </p>
            </div>
            <div>
              <p className="text-slate-400">Guests</p>
              <p className="font-bold text-slate-900 mt-1">
                {booking.guestsCount} Guests
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span>Rental Charge (4 hrs)</span>
              <span className="font-mono font-semibold text-slate-900">
                JMD ${booking.rentalCharge.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Refundable Security Bond</span>
              <span className="font-mono font-semibold text-slate-900">
                JMD ${booking.securityBond.toLocaleString()}
              </span>
            </div>
            <div className="border-t border-slate-200 pt-2 flex items-center justify-between font-bold text-slate-900">
              <span>Total Amount Paid</span>
              <span className="font-mono">
                JMD ${booking.totalPaid.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  toast.info(`Downloading pass for ${booking.accessCode}...`)
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#00a86b] hover:bg-[#00945e] px-4 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Download className="size-3.5" />
                <span>Download Passes</span>
              </button>

              <button
                type="button"
                onClick={() => toast.info("Opening payment receipt...")}
                className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-4 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
              >
                View Payment Receipt
              </button>

              <button
                type="button"
                onClick={onShowQrPass}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-4 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
              >
                <QrCode className="size-3.5" />
                <span>Show QR Pass</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setConfirmCancelOpen(true)}
              className="inline-flex h-9 items-center rounded-lg bg-[#eb2222] hover:bg-[#d11919] px-4 text-xs font-semibold text-white transition-colors cursor-pointer"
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
        description={`Are you sure you want to cancel "${booking.eventTitle}" (${booking.accessCode}) at ${booking.amenityName}?`}
        confirmText="Cancel Booking"
        cancelText="Keep Booking"
        variant="danger"
        iconPreset="cancel"
      />
    </div>
  );
};

export default AmenityBookingDetailView;
