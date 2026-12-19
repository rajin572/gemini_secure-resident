import { CircleCheck, MapPin } from "lucide-react";
import CommunityBackButton from "../shared/CommunityBackButton";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IAmenity } from "@/types";
import { cn } from "@/lib/utils";
import { useGetAmenityDetailsQuery } from "@/redux/features/amenity/amenityApi";
import AmenityImage from "./AmenityImage";
import { formatIsoDay } from "./amenityCalendarUtils";
import { formatJmd, getAmenityPricing } from "./amenityUtils";

interface AmenityDetailViewProps {
  amenity: IAmenity;
  onBack: () => void;
  onViewCalendar: () => void;
  onBookAmenity: () => void;
}

const SectionLabel = ({ children }: { children: string }) => (
  <p className="text-[13px] font-semibold uppercase text-slate-900">
    {children}
  </p>
);

const AmenityDetailView = ({
  amenity: listAmenity,
  onBack,
  onViewCalendar,
  onBookAmenity,
}: AmenityDetailViewProps) => {
  const { data, isFetching } = useGetAmenityDetailsQuery(
    { id: listAmenity.id, date: formatIsoDay(new Date()) },
    { refetchOnMountOrArgChange: true }
  );
  const amenity = data?.data ?? listAmenity;
  const slots = amenity.available_booking_slots ?? [];
  const providedOnSite = amenity.included_items_and_gear ?? [];
  const rules = amenity.rules_and_bylaws ?? [];
  const pricing = getAmenityPricing(amenity);
  const subtext = [
    amenity.operating_days,
    `Standard ${amenity.booking_duration}-hour slots`,
    `Bookings open up to ${amenity.advance_booking_limit} days in advance`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="space-y-6">
      <CommunityBackButton label="Back to Amenities" onClick={onBack} />

      <div className="max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="grid grid-cols-1 items-start gap-6 border-b border-slate-200 p-6 sm:p-8 md:grid-cols-[332px_1fr]">
          <AmenityImage amenity={amenity} className="h-44" />

          <div>
            <p className="text-xs text-slate-900">
              Max Capacity: {amenity.capacity} Guests
            </p>

            <h2 className="mt-3 text-2xl sm:text-[26px] font-semibold leading-tight text-slate-900">
              {amenity.amenity_name}
            </h2>

            {amenity.location && (
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-900">
                <MapPin className="size-3.5" />
                <span>{amenity.location}</span>
              </p>
            )}

            {amenity.description && (
              <p className="mt-2.5 text-sm leading-6 text-slate-900">
                {amenity.description}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <SectionLabel>Operating Hours</SectionLabel>
            <p className="mt-2 text-base font-semibold text-slate-900">
              {amenity.operating_hours ?? ""}
            </p>
            <p className="mt-1 max-w-[370px] text-xs leading-4 text-slate-900">
              {subtext}
            </p>

            <div className="mt-6">
              <SectionLabel>
                {`Available Booking Slots (${amenity.booking_duration} Hrs Each)`}
              </SectionLabel>
              {isFetching && !data ? (
                <div className="py-6 flex justify-center">
                  <SpinLoader label="" />
                </div>
              ) : slots.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">
                  No booking slots configured.
                </p>
              ) : (
                <div className="mt-2 space-y-2">
                  {slots.map((slot) => {
                    const isBooked = slot.is_available === false;
                    return (
                      <div
                        key={slot.slot_name}
                        className="flex min-h-[38px] items-center justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium"
                      >
                        <span className="text-slate-900">{slot.label}</span>
                        {slot.is_available !== undefined && (
                          <span
                            className={cn(
                              isBooked ? "text-red-600" : "text-green-700"
                            )}
                          >
                            {isBooked ? "Booked" : "Available"}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div>
            {providedOnSite.length > 0 && (
              <div className="mb-6">
                <SectionLabel>Provided On Site</SectionLabel>
                <ul className="mt-2 space-y-1.5">
                  {providedOnSite.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-slate-900"
                    >
                      <CircleCheck className="size-3.5 shrink-0 text-green-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {rules.length > 0 && (
              <div>
                <SectionLabel>Booking Rules &amp; Bylaws</SectionLabel>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-4 text-slate-900">
                  {rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs text-slate-900">
            <p>
              <span className="font-medium">
                {pricing.showBond
                  ? "Cancellation & Bond Policy:"
                  : "Cancellation Policy:"}
              </span>{" "}
              <span className="font-semibold">
                {amenity.cancellation_rules ?? ""}
              </span>
            </p>
            {pricing.total > 0 ? (
              <p>
                Rental:{" "}
                <span className="font-mono font-semibold">
                  {formatJmd(pricing.rental)}
                </span>
                {pricing.showBond && (
                  <>
                    {" "}
                    · Refundable Bond:{" "}
                    <span className="font-mono font-semibold">
                      {formatJmd(pricing.bond)}
                    </span>
                  </>
                )}
              </p>
            ) : (
              <p className="font-mono font-semibold">Free for Residents</p>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onViewCalendar}
              className="h-8 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              View Calendar
            </button>
            <button
              type="button"
              onClick={onBookAmenity}
              className="h-8 rounded-lg bg-[#155dfc] px-4 text-sm font-medium text-white transition-colors hover:bg-[#0b4fd8] cursor-pointer"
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
