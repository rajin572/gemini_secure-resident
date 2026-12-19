import { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CommunityBackButton from "../shared/CommunityBackButton";
import AmenityPaymentNotice from "./AmenityPaymentNotice";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormCheckbox } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import { Button } from "@/Components/ui/button";
import PillRadioField from "@/Components/Dashboard/shared/PillRadioField";
import { IAmenity } from "@/types";
import {
  amenityPaymentSchema,
  AmenityBookingFormValues,
  AmenityPaymentFormValues,
} from "@/schemas/community";
import { useCreateAmenityBookingMutation } from "@/redux/features/amenity/amenityApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { toFormData } from "@/utils/authCookies";
import { formatIsoDay } from "./amenityCalendarUtils";
import {
  AMENITY_CURRENCY,
  OFFICE_PAYMENT_ACCEPTED,
  OFFLINE_PAYMENT_TYPE_OPTIONS,
  DEFAULT_PAY_BY_HOURS,
  formatJmd,
  formatPayByLong,
  formatPayByShort,
  formatTimeRange,
  getAmenityPricing,
  getBookingStart,
  getPayByDate,
  toHourMinute,
} from "./amenityUtils";

const OfficeDetailRow = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <div className="flex min-h-[43px] flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
    <span className="text-[13px] text-slate-500">{label}</span>
    <span className="text-[13px] font-medium text-slate-900 text-right">
      {children}
    </span>
  </div>
);

interface AmenityPaymentViewProps {
  amenity: IAmenity;
  schedule: AmenityBookingFormValues;
  onBack: () => void;
  onBooked: (bookingId?: number) => void;
}

const AmenityPaymentView = ({
  amenity,
  schedule,
  onBack,
  onBooked,
}: AmenityPaymentViewProps) => {
  const [createBooking, { isLoading }] = useCreateAmenityBookingMutation();

  const form = useForm<AmenityPaymentFormValues>({
    resolver: zodResolver(amenityPaymentSchema),
    defaultValues: { offlinePaymentType: "cash", agreeTerms: false },
  });

  const slot = amenity.available_booking_slots?.find(
    (item) => item.slot_name === schedule.slotName
  );
  const isoDate = formatIsoDay(schedule.reservationDate);
  const pricing = getAmenityPricing(amenity);
  const holdHours = amenity.pay_by_deadline_hours ?? DEFAULT_PAY_BY_HOURS;
  const payByDate = getPayByDate(
    new Date(),
    getBookingStart(isoDate, slot?.start_time),
    holdHours
  );

  // A free amenity has nothing to pay at the office.
  const isFree = pricing.total === 0;

  const handleSubmit = async (values: AmenityPaymentFormValues) => {
    if (!slot) return;
    const paymentFields = isFree
      ? { payment_method: "free", payment_status: "not_applicable" }
      : {
          payment_method: "offline",
          offline_payment_type: values.offlinePaymentType,
          payment_status: "unpaid",
        };
    const res = await tryCatchWrapper(
      createBooking,
      {
        body: toFormData({
          amenity_id: amenity.id,
          booking_date: isoDate,
          slot_name: slot.slot_name,
          start_time: toHourMinute(slot.start_time),
          end_time: toHourMinute(slot.end_time),
          attendees: Number(schedule.attendees),
          lot_number: schedule.lotNumber,
          event_title: schedule.eventTitle.trim(),
          ...paymentFields,
          currency: AMENITY_CURRENCY,
        }),
      },
      { toastLoadingMessage: "Reserving slot..." }
    );
    if (res?.success) {
      onBooked((res.data as { id?: number } | undefined)?.id);
    }
  };

  return (
    <div className="space-y-6">
      <CommunityBackButton label="Back to Schedule" onClick={onBack} />

      <div className="max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-2xs space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-900">
            Amenity Payment
          </h2>
          <p className="text-sm text-slate-900">
            {amenity.amenity_name} · {isoDate}
            {slot && ` · ${formatTimeRange(slot.start_time, slot.end_time)}`} ·{" "}
            {schedule.attendees} Guests
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4">
          <p className="text-[13px] text-slate-900">
            {pricing.showBond
              ? "Total Fee & Refundable Deposit"
              : "Total Rental Fee"}
          </p>
          <p className="mt-0.5 text-2xl font-bold font-mono text-slate-900">
            {formatJmd(pricing.total)}
          </p>
          {pricing.showBond && (
            <p className="mt-0.5 text-sm text-slate-900">
              Deposit is refundable after event, subject to no damages and
              cleanup inspection.
            </p>
          )}
        </div>

        <ReuseableForm form={form} onSubmit={handleSubmit}>
          <FieldGroup className="gap-6">
            <div className="space-y-2.5">
              <p className="text-xs text-slate-900">Payment method</p>
              <div className="flex min-h-[68px] w-full items-center gap-3 rounded-xl border border-[#155dfc] bg-[#f5f8ff] px-4 py-3">
                <span className="size-4 shrink-0 rounded-full border-[5px] border-[#155dfc] bg-white" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-slate-900">
                    Pay at Office
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {OFFICE_PAYMENT_ACCEPTED} · slot held {holdHours} hrs
                  </span>
                </span>
              </div>
            </div>

            {!isFree && (
              <PillRadioField
                control={form.control}
                name="offlinePaymentType"
                label="How will you pay at the office?"
                labelClassName="text-xs! font-normal! text-slate-900!"
                options={OFFLINE_PAYMENT_TYPE_OPTIONS}
                className="grid-cols-3 min-[480px]:grid-cols-3"
              />
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 divide-y divide-slate-200">
              <OfficeDetailRow label="Amount due at office">
                <span className="font-mono text-sm font-semibold text-[#155dfc]">
                  {formatJmd(pricing.total)}
                </span>
              </OfficeDetailRow>
              <OfficeDetailRow label="Where to pay">
                {amenity.office_payment_location ?? ""}
              </OfficeDetailRow>
              <OfficeDetailRow label="Office hours">
                {amenity.office_payment_hours ?? ""}
              </OfficeDetailRow>
              <OfficeDetailRow label="Accepted">
                {OFFICE_PAYMENT_ACCEPTED}
              </OfficeDetailRow>
              <OfficeDetailRow label="Pay by">
                <span className="text-[#e7000b]">
                  {formatPayByLong(payByDate)}
                </span>
              </OfficeDetailRow>
            </div>

            <AmenityPaymentNotice
              title={`Your slot is held for ${holdHours} hours`}
            >
              Pay at the office before {formatPayByShort(payByDate)} to
              confirm. Unpaid bookings are released automatically. Your Access
              QR Pass is issued once payment is recorded.
            </AmenityPaymentNotice>

            <FormCheckbox
              control={form.control}
              name="agreeTerms"
              label={
                pricing.showBond
                  ? "I agree to the Amenity Booking Terms & Conditions. The deposit is refundable after event, subject to no damages and satisfactory cleanup inspection."
                  : "I agree to the Amenity Booking Terms & Conditions."
              }
              className="items-start gap-2.5"
              labelClassName="text-xs! font-normal! leading-4! text-slate-900! cursor-pointer max-w-[760px]"
              checkboxClassName="mt-0.5 size-3.5 rounded-[3px] border-slate-400 bg-white data-[state=checked]:bg-[#155dfc] data-[state=checked]:border-[#155dfc] data-[state=checked]:text-white"
            />

            <Button
              type="submit"
              disabled={isLoading || !slot}
              className="h-10 w-full rounded-lg bg-[#155dfc] hover:bg-[#0b4fd8] text-sm font-medium text-white"
            >
              Reserve Slot · Pay at Office
            </Button>
          </FieldGroup>
        </ReuseableForm>
      </div>
    </div>
  );
};

export default AmenityPaymentView;
