import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CommunityBackButton from "../shared/CommunityBackButton";
import { IAmenityBooking } from "@/types";
import { formatBookingDate } from "./amenityUtils";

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
  const passes = booking.passes ?? [];
  const [index, setIndex] = useState(0);
  const pass = passes[index];

  const navButton =
    "inline-flex size-8 items-center justify-center rounded-md border border-slate-200 text-slate-900 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer";

  return (
    <div className="space-y-6">
      <CommunityBackButton label="Back to Booking Details" onClick={onBack} />

      <div className="max-w-[520px] rounded-2xl border border-slate-200 bg-white px-6 pt-7 pb-6 text-center shadow-2xs">
        <h2 className="text-lg font-semibold text-slate-900">
          Amenity Access QR Pass
        </h2>
        <p className="mt-3 text-sm text-slate-900">
          {booking.amenity?.amenity_name} ·{" "}
          {formatBookingDate(booking.booking_date)}
        </p>

        {pass ? (
          <>
            <div className="mt-3 inline-flex rounded-xl border border-slate-200 bg-white p-2.5">
              <QRCodeSVG
                value={pass.pass_code}
                size={160}
                level="M"
                fgColor="#000000"
                bgColor="#ffffff"
                title={`Access QR pass ${pass.pass_code}`}
              />
            </div>

            <p className="mt-5 text-lg font-semibold text-slate-900">
              {pass.pass_code}
            </p>

            {passes.length > 1 && (
              <div className="mt-2 flex items-center justify-center gap-3 text-sm text-slate-900">
                <button
                  type="button"
                  aria-label="Previous guest pass"
                  disabled={index === 0}
                  onClick={() => setIndex((prev) => prev - 1)}
                  className={navButton}
                >
                  <ChevronLeft className="size-4" />
                </button>
                <span>
                  Guest {pass.guest_number} of {passes.length}
                  {pass.is_used && " · Used"}
                </span>
                <button
                  type="button"
                  aria-label="Next guest pass"
                  disabled={index === passes.length - 1}
                  onClick={() => setIndex((prev) => prev + 1)}
                  className={navButton}
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="mt-6 text-sm text-slate-500">
            No passes issued for this booking yet.
          </p>
        )}

        <button
          type="button"
          onClick={onDone}
          className="mt-4 h-9 w-full rounded-lg bg-[#0f172a] text-sm font-medium text-white transition-colors hover:bg-[#1e293b] cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default AmenityQrPassView;
