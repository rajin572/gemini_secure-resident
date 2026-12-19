import { Users } from "lucide-react";
import { IAmenity } from "@/types";
import AmenityImage from "./AmenityImage";
import { formatJmd, toAmount } from "./amenityUtils";

interface AmenitiesGridViewProps {
  amenities: IAmenity[];
  onViewDetails: (amenity: IAmenity) => void;
  onReserveSlot: (amenity: IAmenity) => void;
}

const AmenitiesGridView = ({
  amenities,
  onViewDetails,
  onReserveSlot,
}: AmenitiesGridViewProps) => {
  if (amenities.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-slate-500">
        No amenities found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {amenities.map((amenity) => {
        const rentalFee = toAmount(amenity.rental_fee);
        return (
          <article
            key={amenity.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs"
          >
            <AmenityImage amenity={amenity} className="h-36" />

            <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
              <h3 className="text-lg font-semibold leading-tight text-slate-900">
                {amenity.amenity_name}
              </h3>
              {amenity.description && (
                <p className="mt-1.5 text-xs leading-4 text-slate-900">
                  {amenity.description}
                </p>
              )}

              <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-900">
                  <Users className="size-3.5" />
                  Cap: {amenity.capacity}
                </span>
                <span className="font-mono font-semibold text-[#155dfc]">
                  {rentalFee > 0 ? formatJmd(rentalFee) : "Free"}
                </span>
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
                <button
                  type="button"
                  onClick={() => onViewDetails(amenity)}
                  className="h-8 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => onReserveSlot(amenity)}
                  className="h-8 rounded-lg bg-[#155dfc] text-xs font-medium text-white transition-colors hover:bg-[#0b4fd8] cursor-pointer"
                >
                  Reserve Slot
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default AmenitiesGridView;
