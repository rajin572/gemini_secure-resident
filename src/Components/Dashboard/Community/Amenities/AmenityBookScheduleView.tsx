import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormCheckbox,
  FormDatePicker,
  FormInput,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { FieldGroup } from "@/Components/ui/field";
import { Button } from "@/Components/ui/button";
import { IAmenity } from "@/types";
import {
  getAmenityBookingSchema,
  AmenityBookingFormValues,
} from "@/schemas/community";
import { cn } from "@/lib/utils";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import { useGetAmenityDetailsQuery } from "@/redux/features/amenity/amenityApi";
import CommunityBackButton from "../shared/CommunityBackButton";
import {
  formatIsoDay,
  getBookableMonths,
  isOutsideBookingWindow,
  toMonthKey,
} from "./amenityCalendarUtils";
import {
  formatJmd,
  getAmenityPricing,
  hasSlotStarted,
} from "./amenityUtils";
import useAmenityDayAvailability from "./useAmenityDayAvailability";

interface AmenityBookScheduleViewProps {
  amenity: IAmenity;
  initialValues?: Partial<AmenityBookingFormValues>;
  onBack: () => void;
  onChangeAmenity: () => void;
  onProceedToPayment: (values: AmenityBookingFormValues) => void;
}

const AmenityBookScheduleView = ({
  amenity,
  initialValues,
  onBack,
  onChangeAmenity,
  onProceedToPayment,
}: AmenityBookScheduleViewProps) => {
  const { data: meData } = useGetMeQuery();
  const lotNumber = meData?.data?.resident?.lot_number;
  const months = getBookableMonths(amenity.advance_booking_limit);

  const schema = useMemo(
    () => getAmenityBookingSchema(amenity.capacity),
    [amenity.capacity]
  );

  const form = useForm<AmenityBookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      reservationDate: initialValues?.reservationDate,
      slotName: initialValues?.slotName ?? "",
      attendees: initialValues?.attendees ?? "",
      lotNumber: lotNumber ? `Lot ${lotNumber}` : "",
      eventTitle: initialValues?.eventTitle ?? "",
      agreeBylaws: false,
    },
  });

  const reservationDate = form.watch("reservationDate");
  const selectedSlotName = form.watch("slotName");
  const isBylawsAgreed = form.watch("agreeBylaws");
  const isoDate = reservationDate ? formatIsoDay(reservationDate) : undefined;

  const [visibleMonth, setVisibleMonth] = useState(
    toMonthKey(reservationDate ?? new Date())
  );
  const { isSlotBlocked } = useAmenityDayAvailability(
    amenity.id,
    visibleMonth
  );

  const { data: detailData, isFetching: isSlotsFetching } =
    useGetAmenityDetailsQuery(
      { id: amenity.id, date: isoDate },
      { skip: !isoDate, refetchOnMountOrArgChange: true }
    );
  const slots = useMemo(
    () => detailData?.data?.available_booking_slots ?? [],
    [detailData]
  );

  useEffect(() => {
    if (lotNumber && !form.getValues("lotNumber")) {
      form.setValue("lotNumber", `Lot ${lotNumber}`);
    }
  }, [lotNumber, form]);

  useEffect(() => {
    if (isSlotsFetching || !isoDate) return;
    const isOpen = (slot: (typeof slots)[number]) =>
      slot.is_available !== false &&
      !isSlotBlocked(isoDate, slot) &&
      !hasSlotStarted(isoDate, slot.start_time);
    const current = slots.find((slot) => slot.slot_name === selectedSlotName);
    if (current && isOpen(current)) return;
    const firstOpen = slots.find(isOpen);
    form.setValue("slotName", firstOpen?.slot_name ?? "");
  }, [slots, isSlotsFetching, isoDate, selectedSlotName, isSlotBlocked, form]);

  const pricing = getAmenityPricing(amenity);

  const handleSubmit = (values: AmenityBookingFormValues) => {
    onProceedToPayment(values);
  };

  const labelClass = "text-sm font-medium text-slate-900";
  const inputClass =
    "h-11! py-0! bg-white! border-slate-200! text-slate-900! text-sm! rounded-lg! shadow-none!";

  return (
    <div className="space-y-6">
      <CommunityBackButton label="Back" onClick={onBack} />

      <div className="max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 mb-5">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Book Schedule
            </h2>
            <p className="mt-0.5 text-sm font-medium text-slate-900">
              {amenity.amenity_name} · Max {amenity.capacity} guests
            </p>
          </div>
          <button
            type="button"
            onClick={onChangeAmenity}
            className="pt-2 text-sm font-medium text-[#155dfc] hover:text-[#0b4fd8] cursor-pointer"
          >
            Change
          </button>
        </div>

        <ReuseableForm form={form} onSubmit={handleSubmit}>
          <FieldGroup className="gap-5">
            <FormDatePicker
              control={form.control}
              name="reservationDate"
              label="Reservation Date"
              labelClassName={labelClass}
              placeholder="Select a date"
              formatString="MM/dd/yyyy"
              startMonth={new Date(`${months[0].key}-01T00:00:00`)}
              endMonth={new Date(`${months[months.length - 1].key}-01T00:00:00`)}
              disabledDate={(date) =>
                isOutsideBookingWindow(date, amenity.advance_booking_limit)
              }
              onMonthChange={(month) => setVisibleMonth(toMonthKey(month))}
              triggerClassName="h-11 bg-white! border-slate-200! text-slate-900! text-sm! font-normal! rounded-lg! shadow-none! justify-between flex-row-reverse"
            />

            <div className="space-y-2">
              <p className={labelClass}>Select Time Slot</p>
              {!isoDate ? (
                <p className="text-xs text-slate-500">
                  Pick a reservation date to see the available slots.
                </p>
              ) : isSlotsFetching ? (
                <div className="py-4 flex justify-center sm:max-w-[706px]">
                  <SpinLoader label="" />
                </div>
              ) : slots.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No slots available for this date.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:max-w-[706px] sm:grid-cols-3">
                  {slots.map((slot) => {
                    const isStarted =
                      !!isoDate && hasSlotStarted(isoDate, slot.start_time);
                    const isSlotBlockedHere =
                      !!isoDate && isSlotBlocked(isoDate, slot);
                    const isBooked =
                      slot.is_available === false ||
                      isSlotBlockedHere ||
                      isStarted;
                    const isSelected = selectedSlotName === slot.slot_name;
                    return (
                      <button
                        key={slot.slot_name}
                        type="button"
                        disabled={isBooked}
                        onClick={() =>
                          form.setValue("slotName", slot.slot_name, {
                            shouldValidate: true,
                          })
                        }
                        className={cn(
                          "rounded-lg border px-3 py-3 text-left transition-colors",
                          isBooked
                            ? "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed"
                            : isSelected
                            ? "border-[#155dfc] bg-[#eff5ff] text-slate-900 cursor-pointer"
                            : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 cursor-pointer"
                        )}
                      >
                        <p className="text-xs font-semibold">{slot.slot_name}</p>
                        <p className="mt-1 text-[11px]">{slot.label}</p>
                        <p className="mt-1 text-[11px] font-medium">
                          {isSlotBlockedHere
                            ? "Blocked"
                            : slot.is_available === false
                            ? "Booked"
                            : isStarted
                            ? "Time Passed"
                            : "Available"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
              {form.formState.errors.slotName && (
                <p className="text-xs text-red-500">
                  {form.formState.errors.slotName.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                control={form.control}
                name="attendees"
                label={`Attendees (Max Capacity: ${amenity.capacity})`}
                labelClassName={labelClass}
                placeholder={String(amenity.capacity)}
                inputClassName={inputClass}
              />
              <FormInput
                control={form.control}
                name="lotNumber"
                label="Lot Number"
                labelClassName={labelClass}
                disabled
                inputClassName={cn(inputClass, "bg-slate-50! opacity-100!")}
              />
            </div>

            <FormInput
              control={form.control}
              name="eventTitle"
              label="Event Title"
              labelClassName={labelClass}
              placeholder="e.g. Sunday Family Cookout, Tennis Drill, Birthday Party"
              inputClassName={cn(inputClass, "placeholder:text-slate-400!")}
            />

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-4">
                  <span>Rental Charge ({amenity.booking_duration} hrs)</span>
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
                <span>Total Amount Due</span>
                <span className="font-mono text-[#155dfc]">
                  {formatJmd(pricing.total)}
                </span>
              </div>
            </div>

            <FormCheckbox
              control={form.control}
              name="agreeBylaws"
              label="I agree to the Community Bylaws and this amenity's booking rules and cancellation policy."
              className="items-start gap-2.5"
              labelClassName="text-xs! font-normal! leading-4! text-slate-900! cursor-pointer"
              checkboxClassName="mt-0.5 size-3.5 rounded-[3px] border-slate-400 bg-white data-[state=checked]:bg-[#155dfc] data-[state=checked]:border-[#155dfc] data-[state=checked]:text-white"
            />

            <Button
              type="submit"
              className={cn(
                "w-full h-11 rounded-lg text-sm font-medium text-white transition-colors",
                isBylawsAgreed
                  ? "bg-[#155dfc] hover:bg-[#0b4fd8]"
                  : "bg-[#cad5e2] hover:bg-[#bccadb]"
              )}
            >
              Confirm Reservation · {formatJmd(pricing.total)}
            </Button>
          </FieldGroup>
        </ReuseableForm>
      </div>
    </div>
  );
};

export default AmenityBookScheduleView;
