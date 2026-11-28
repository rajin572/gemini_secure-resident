import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormCheckbox,
  FormDatePicker,
  FormInput,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import { Button } from "@/Components/ui/button";
import { IAmenityItem } from "@/types";
import {
  amenityBookingSchema,
  AmenityBookingFormValues,
} from "@/schemas/community";
import { cn } from "@/lib/utils";
// import { useCreateAmenityBookingMutation } from "@/redux/features/community/communityApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface AmenityBookScheduleViewProps {
  amenity: IAmenityItem;
  initialDate?: Date;
  initialSlotId?: string;
  onBack: () => void;
  onChangeAmenity: () => void;
  onProceedToPayment: (values: AmenityBookingFormValues) => void;
}

const AmenityBookScheduleView = ({
  amenity,
  initialDate = new Date(2026, 9, 28),
  initialSlotId,
  onBack,
  onChangeAmenity,
  onProceedToPayment,
}: AmenityBookScheduleViewProps) => {
  const defaultSlot =
    initialSlotId ??
    amenity.slots.find((s) => s.status === "Available")?._id ??
    amenity.slots[0]._id;

  const form = useForm<AmenityBookingFormValues>({
    resolver: zodResolver(amenityBookingSchema),
    defaultValues: {
      reservationDate: initialDate,
      slotId: defaultSlot,
      attendees: "50",
      lotNumber: "Lot 125 (Jhon Doe) · Verified",
      eventTitle: "",
      agreeBylaws: false,
    },
  });

  // TODO: wire to useCreateAmenityBookingMutation once the endpoint exists.
  // const [createAmenityBooking] = useCreateAmenityBookingMutation();

  const selectedSlotId = form.watch("slotId");
  const isBylawsAgreed = form.watch("agreeBylaws");
  const totalDue = amenity.feeAmount + amenity.bondAmount;

  const handleSubmit = async (values: AmenityBookingFormValues) => {
    // const res = await tryCatchWrapper(
    //   createAmenityBooking,
    //   {
    //     body: {
    //       amenityId: amenity._id,
    //       reservationDate: values.reservationDate.toISOString(),
    //       slotId: values.slotId,
    //       attendees: Number(values.attendees),
    //       lotNumber: values.lotNumber,
    //       eventTitle: values.eventTitle,
    //       agreeBylaws: values.agreeBylaws,
    //     },
    //   },
    //   { toastLoadingMessage: "Reserving slot..." }
    // );
    // if (res?.success) {
    //   onProceedToPayment(values);
    // }
    onProceedToPayment(values);
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#0d5ef4] transition-colors cursor-pointer"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back</span>
      </button>

      <div className="max-w-3xl rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Book Schedule
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {amenity.name} · Max {amenity.capacity} guests
            </p>
          </div>
          <button
            type="button"
            onClick={onChangeAmenity}
            className="text-xs font-semibold text-[#0d5ef4] hover:text-[#0b52d6] cursor-pointer"
          >
            Change
          </button>
        </div>

        <ReuseableForm form={form} onSubmit={handleSubmit}>
          <FieldGroup className="gap-4">
            <FormDatePicker
              control={form.control}
              name="reservationDate"
              label="Reservation Date"
              labelClassName="text-xs font-semibold text-slate-800"
              formatString="MM/dd/yyyy"
              triggerClassName="h-10 bg-white! border-slate-200! text-slate-900! text-sm! rounded-lg! justify-between flex-row-reverse"
            />

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-800">
                Select Time Slot
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {amenity.slots.map((slot) => {
                  const isBooked = slot.status === "Booked";
                  const isSelected = selectedSlotId === slot._id;
                  return (
                    <button
                      key={slot._id}
                      type="button"
                      disabled={isBooked}
                      onClick={() =>
                        form.setValue("slotId", slot._id, {
                          shouldValidate: true,
                        })
                      }
                      className={cn(
                        "rounded-xl border p-3 text-left transition-colors",
                        isBooked
                          ? "border-slate-200 bg-slate-100/80 text-slate-400 cursor-not-allowed"
                          : isSelected
                          ? "border-[#0d5ef4] bg-blue-50/60 cursor-pointer"
                          : "border-slate-200 bg-white hover:border-slate-300 cursor-pointer"
                      )}
                    >
                      <p
                        className={cn(
                          "text-xs font-bold",
                          isBooked ? "text-slate-400" : "text-slate-900"
                        )}
                      >
                        {slot.label}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {slot.timeRange}
                      </p>
                      <p
                        className={cn(
                          "text-[11px] font-semibold mt-1",
                          isBooked ? "text-slate-400" : "text-slate-900"
                        )}
                      >
                        {slot.status}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <FormInput
                control={form.control}
                name="attendees"
                label={`Attendees (Max Capacity: ${amenity.capacity})`}
                labelClassName="text-xs font-semibold text-slate-800"
                placeholder="50"
                inputClassName="h-10! py-0! bg-white! border-slate-200! text-slate-900! text-sm! rounded-lg!"
              />
              <FormInput
                control={form.control}
                name="lotNumber"
                label="Lot Number"
                labelClassName="text-xs font-semibold text-slate-800"
                disabled
                inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-slate-700! text-sm! rounded-lg!"
              />
            </div>

            <FormInput
              control={form.control}
              name="eventTitle"
              label="Event Title"
              labelClassName="text-xs font-semibold text-slate-800"
              placeholder="e.g. Sunday Family Cookout, Tennis Drill, Birthday Party"
              inputClassName="h-10! py-0! bg-white! border-slate-200! text-slate-900! placeholder:text-slate-400! text-sm! rounded-lg!"
            />

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>Rental Charge (4 hrs)</span>
                <span className="font-mono font-semibold text-slate-900">
                  JMD ${amenity.feeAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Refundable Security Bond</span>
                <span className="font-mono font-semibold text-slate-900">
                  JMD ${amenity.bondAmount.toLocaleString()}
                </span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex items-center justify-between font-bold">
                <span className="text-slate-900">Total Amount Due</span>
                <span className="font-mono text-[#0d5ef4]">
                  JMD ${totalDue.toLocaleString()}
                </span>
              </div>
            </div>

            <FormCheckbox
              control={form.control}
              name="agreeBylaws"
              label="I agree to the Community Bylaws (Music off by 10:00 PM, no open flames, adhesive strips only, and 48 hr cancellation policy)."
              className="items-start gap-2.5"
              labelClassName="text-xs! font-normal! text-slate-600! cursor-pointer"
              checkboxClassName="mt-0.5 border-slate-300 bg-white data-[state=checked]:bg-[#0d5ef4] data-[state=checked]:border-[#0d5ef4] data-[state=checked]:text-white"
            />

            <Button
              type="submit"
              className={cn(
                "w-full h-11 rounded-lg text-xs sm:text-sm font-semibold transition-colors",
                isBylawsAgreed
                  ? "bg-[#0d5ef4] hover:bg-[#0b52d6] text-white"
                  : "bg-[#cfd8e3] hover:bg-[#bfcadd] text-white"
              )}
            >
              Confirm Reservation · JMD ${totalDue.toLocaleString()}
            </Button>
          </FieldGroup>
        </ReuseableForm>
      </div>
    </div>
  );
};

export default AmenityBookScheduleView;
