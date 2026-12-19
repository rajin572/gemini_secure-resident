import { ImageOff } from "lucide-react";
import { IAmenity } from "@/types";
import { cn } from "@/lib/utils";
import { getAmenityImageLabel } from "./amenityUtils";

interface AmenityImageProps {
  amenity: Pick<
    IAmenity,
    "amenity_image" | "amenity_name" | "category" | "amenity_type"
  >;
  className?: string;
}

/** Amenity photo with the dark bottom gradient and category label. */
const AmenityImage = ({ amenity, className }: AmenityImageProps) => (
  <div
    className={cn(
      "relative w-full overflow-hidden rounded-xl bg-slate-100",
      className
    )}
  >
    {amenity.amenity_image ? (
      <img
        src={amenity.amenity_image}
        alt={amenity.amenity_name}
        className="h-full w-full object-cover"
      />
    ) : (
      <div className="flex h-full w-full items-center justify-center text-slate-400">
        <ImageOff className="size-6" />
      </div>
    )}
    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
    <span className="absolute bottom-2.5 left-3 text-xs font-semibold tracking-wide text-white">
      {getAmenityImageLabel(amenity)}
    </span>
  </div>
);

export default AmenityImage;
