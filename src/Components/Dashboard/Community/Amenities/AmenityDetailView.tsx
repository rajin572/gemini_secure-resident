import { ArrowLeft, CheckCircle2, MapPin } from "lucide-react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IAmenityItem } from "@/types";
import { cn } from "@/lib/utils";

interface AmenityDetailViewProps {
  amenity: IAmenityItem;
  onBack: () => void;
  onViewCalendar: () => void;
  onBookAmenity: () => void;
}

const AmenityDetailView = ({
  amenity,
  onBack,
  onViewCalendar,
  onBookAmenity,
}: AmenityDetailViewProps) => {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#0d5ef4] transition-colors cursor-pointer"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to Amenities</span>
      </button>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-start border-b border-slate-100">
          <div className="relative h-40 w-full overflow-hidden rounded-xl bg-slate-100">
            <img
              src={amenity.image}
              alt={amenity.name}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white">
              {amenity.imageLabel}
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <Tag theme="success" className="rounded-md px-2.5 py-0.5 text-[11px]">
                Available
              </Tag>
              <span className="text-xs font-medium text-slate-600">
                Max Capacity: {amenity.capacity} Guests
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {amenity.name}
            </h2>

            <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="size-3.5 text-slate-400" />
              <span>{amenity.location}</span>
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 pt-1">
              {amenity.description}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 border-b border-slate-100">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                OPERATING HOURS
              </p>
              <p className="text-base font-bold text-slate-900">
                {amenity.operatingHours}
              </p>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                {amenity.operatingSubtext}
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                AVAILABLE BOOKING SLOTS (4 HRS EACH)
              </p>
              <div className="space-y-2">
                {amenity.slots.map((slot) => (
                  <div
                    key={slot._id}
                    className="rounded-xl border border-slate-200/80 px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="font-medium text-slate-800">
                      {slot.label} ({slot.timeRange})
                    </span>
                    <span
                      className={cn(
                        "font-semibold",
                        slot.status === "Available"
                          ? "text-[#00a86b]"
                          : "text-[#eb2222]"
                      )}
                    >
                      {slot.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                PROVIDED ON SITE
              </p>
              <ul className="space-y-2">
                {amenity.providedOnSite.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="size-3.5 text-[#00a86b] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                BOOKING RULES &amp; BYLAWS
              </p>
              <ul className="space-y-1.5 list-disc pl-4 text-xs text-slate-600 leading-relaxed">
                {amenity.rulesAndBylaws.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <p>
              <span className="font-semibold text-slate-900">
                Cancellation &amp; Bond Policy (100% Refundable):
              </span>{" "}
              48 hours advance notice required. Rental:
            </p>
            <p className="font-mono font-semibold text-slate-900">
              {amenity.feeAmount > 0
                ? `JMD $${amenity.feeAmount.toLocaleString()} · Refundable Bond: JMD $${amenity.bondAmount.toLocaleString()}`
                : "Free for Residents"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onViewCalendar}
              className="h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-5 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
            >
              View Calendar
            </button>
            <button
              type="button"
              onClick={onBookAmenity}
              className="h-10 rounded-lg bg-[#0d5ef4] hover:bg-[#0b52d6] px-5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Book Amenity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmenityDetailView;
