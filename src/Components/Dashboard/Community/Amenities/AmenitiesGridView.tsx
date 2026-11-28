import { Users } from "lucide-react";
import { IAmenityItem } from "@/types";

interface AmenitiesGridViewProps {
  amenities: IAmenityItem[];
  onViewDetails: (amenity: IAmenityItem) => void;
  onReserveSlot: (amenity: IAmenityItem) => void;
}

const AmenitiesGridView = ({
  amenities,
  onViewDetails,
  onReserveSlot,
}: AmenitiesGridViewProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {amenities.map((amenity) => (
        <article
          key={amenity._id}
          className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs flex flex-col justify-between gap-3.5"
        >
          <div className="space-y-3">
            <div className="relative h-40 w-full overflow-hidden rounded-xl bg-slate-100">
              <img
                src={amenity.image}
                alt={amenity.name}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white">
                {amenity.imageLabel}
              </span>
            </div>

            <div className="px-0.5 space-y-1.5">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {amenity.name}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                {amenity.description}
              </p>
            </div>
          </div>

          <div className="space-y-3 px-0.5 pt-1">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                <Users className="size-3.5 text-slate-500" />
                Cap: {amenity.capacity}
              </span>
              <span className="font-mono font-semibold text-[#0d5ef4]">
                {amenity.feeLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onViewDetails(amenity)}
                className="h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
              >
                View Details
              </button>
              <button
                type="button"
                onClick={() => onReserveSlot(amenity)}
                className="h-9 rounded-lg bg-[#0d5ef4] hover:bg-[#0b52d6] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Reserve Slot
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default AmenitiesGridView;
