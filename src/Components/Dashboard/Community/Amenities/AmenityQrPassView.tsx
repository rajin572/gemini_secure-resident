import { ArrowLeft } from "lucide-react";
import { IAmenityBooking } from "@/types";

interface AmenityQrPassViewProps {
  booking: IAmenityBooking;
  onBack: () => void;
  onDone: () => void;
}

const AmenityQrPassView = ({
  booking,
  onBack,
  onDone,
}: AmenityQrPassViewProps) => {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#0d5ef4] transition-colors cursor-pointer"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to Booking Details</span>
      </button>

      <div className="max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs text-center space-y-5">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Amenity Access QR Pass
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {booking.amenityName} · {booking.dateLabel}
          </p>
        </div>

        <div className="mx-auto inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <svg
            viewBox="0 0 120 120"
            className="size-36 text-slate-950"
            role="img"
            aria-label={`QR Code for ${booking.accessCode}`}
          >
            <rect width="120" height="120" fill="white" />
            {/* Top-left finder */}
            <rect x="8" y="8" width="32" height="32" fill="currentColor" />
            <rect x="13" y="13" width="22" height="22" fill="white" />
            <rect x="18" y="18" width="12" height="12" fill="currentColor" />
            {/* Top-right finder */}
            <rect x="80" y="8" width="32" height="32" fill="currentColor" />
            <rect x="85" y="13" width="22" height="22" fill="white" />
            <rect x="90" y="18" width="12" height="12" fill="currentColor" />
            {/* Bottom-left finder */}
            <rect x="8" y="80" width="32" height="32" fill="currentColor" />
            <rect x="13" y="85" width="22" height="22" fill="white" />
            <rect x="18" y="90" width="12" height="12" fill="currentColor" />
            {/* Data matrix blocks */}
            <rect x="48" y="10" width="8" height="8" fill="currentColor" />
            <rect x="64" y="10" width="8" height="8" fill="currentColor" />
            <rect x="48" y="26" width="16" height="8" fill="currentColor" />
            <rect x="56" y="42" width="16" height="8" fill="currentColor" />
            <rect x="10" y="48" width="14" height="8" fill="currentColor" />
            <rect x="32" y="48" width="14" height="14" fill="currentColor" />
            <rect x="52" y="56" width="18" height="10" fill="currentColor" />
            <rect x="78" y="48" width="12" height="12" fill="currentColor" />
            <rect x="98" y="52" width="14" height="14" fill="currentColor" />
            <rect x="12" y="64" width="14" height="8" fill="currentColor" />
            <rect x="48" y="74" width="12" height="12" fill="currentColor" />
            <rect x="70" y="72" width="16" height="8" fill="currentColor" />
            <rect x="94" y="74" width="16" height="10" fill="currentColor" />
            <rect x="48" y="94" width="10" height="16" fill="currentColor" />
            <rect x="66" y="92" width="14" height="12" fill="currentColor" />
            <rect x="88" y="92" width="12" height="18" fill="currentColor" />
            <rect x="104" y="98" width="8" height="12" fill="currentColor" />
          </svg>
        </div>

        <p className="text-sm font-mono font-bold tracking-wider text-slate-900">
          {booking.accessCode}
        </p>

        <button
          type="button"
          onClick={onDone}
          className="h-10 w-full rounded-lg bg-[#081326] hover:bg-[#10203d] text-xs font-semibold text-white transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default AmenityQrPassView;
