import { ReactNode, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard, QrCode } from "lucide-react";
import CommunityBackButton from "../shared/CommunityBackButton";
import AmenityPaymentNotice from "./AmenityPaymentNotice";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormCheckbox,
  FormInput,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { FieldGroup } from "@/Components/ui/field";
import { Button } from "@/Components/ui/button";
import {
  IAmenityItem,
  ISavedPaymentCard,
  TAmenityPaymentMode,
} from "@/types";
import {
  addPaymentCardSchema,
  AddPaymentCardFormValues,
  amenityPaymentSchema,
  AmenityPaymentFormValues,
} from "@/schemas/community";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  AMENITY_OFFICE_INFO,
  PAY_LATER_HOLD_HOURS,
  formatJmd,
  formatPayByLong,
  formatPayByShort,
  getPayByDate,
} from "./amenityPaymentUtils";
// import { usePayAmenityBookingMutation, useReserveAmenityPayLaterMutation } from "@/redux/features/community/communityApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const PAYMENT_MODE_OPTIONS: Array<{
  value: TAmenityPaymentMode;
  title: string;
  subtitle: string;
}> = [
  {
    value: "online",
    title: "Pay Online Now",
    subtitle: "Card payment · Access QR pass issued instantly",
  },
  {
    value: "office",
    title: "Pay Later at Office",
    subtitle: `Cash, bank transfer or cheque · slot held ${PAY_LATER_HOLD_HOURS} hrs`,
  },
];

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
  amenity: IAmenityItem;
  eventDate: Date;
  guestsCount: number;
  cards: ISavedPaymentCard[];
  initialMode?: TAmenityPaymentMode;
  backLabel?: string;
  onBack: () => void;
  onModeChange?: (mode: TAmenityPaymentMode) => void;
  onPaymentSuccess: () => void;
  onGenerateQr: () => void;
  onReservePayLater: (payByLabel: string) => void;
}

const AmenityPaymentView = ({
  amenity,
  eventDate,
  guestsCount,
  cards,
  initialMode = "online",
  backLabel = "Back to Schedule",
  onBack,
  onModeChange,
  onPaymentSuccess,
  onGenerateQr,
  onReservePayLater,
}: AmenityPaymentViewProps) => {
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);

  const form = useForm<AmenityPaymentFormValues>({
    resolver: zodResolver(amenityPaymentSchema),
    defaultValues: {
      paymentMode: initialMode,
      cardId: cards[0]?._id ?? "",
      agreeTerms: false,
    },
  });

  const addCardForm = useForm<AddPaymentCardFormValues>({
    resolver: zodResolver(addPaymentCardSchema),
    defaultValues: {
      cardHolder: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
    },
  });

  const selectedCardId = form.watch("cardId");
  const paymentMode = form.watch("paymentMode");
  const isPayLater = paymentMode === "office";
  const totalAmount = amenity.feeAmount + amenity.bondAmount;
  const dateLabel = format(eventDate, "yyyy-MM-dd");
  const payByDate = getPayByDate(eventDate);

  const handleSelectMode = (mode: TAmenityPaymentMode) => {
    form.setValue("paymentMode", mode);
    form.clearErrors();
    onModeChange?.(mode);
  };

  const handleSubmit = (values: AmenityPaymentFormValues) => {
    if (values.paymentMode === "office") {
      // TODO: wire to the pay-later reservation endpoint once it exists.
      toast.success(
        `Slot reserved · pay at the office by ${formatPayByShort(payByDate)}`
      );
      onReservePayLater(formatPayByShort(payByDate));
      return;
    }

    // TODO: wire to the online amenity payment endpoint once it exists.
    toast.success("Amenity reservation confirmed");
    onPaymentSuccess();
  };

  const handleAddCardSubmit = (_values: AddPaymentCardFormValues) => {
    toast.success("Card added (design preview)");
    addCardForm.reset();
    setIsAddCardOpen(false);
  };

  return (
    <div className="space-y-6">
      <CommunityBackButton label={backLabel} onClick={onBack} />

      <div className="max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-2xs space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-900">
            Amenity Payment
          </h2>
          <p className="text-sm text-slate-900">
            {amenity.name} · {dateLabel} · {guestsCount} Guests
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4">
          <p className="text-[13px] text-slate-900">
            Total Fee &amp; Refundable Deposit
          </p>
          <p className="mt-0.5 text-2xl font-bold font-mono text-slate-900">
            {formatJmd(totalAmount)}
          </p>
          <p className="mt-0.5 text-sm text-slate-900">
            Deposit is refundable after event, subject to no damages and cleanup
            inspection.
          </p>
        </div>

        <ReuseableForm form={form} onSubmit={handleSubmit}>
          <FieldGroup className="gap-6">
            <div className="space-y-2.5">
              <p className="text-xs text-slate-900">
                How would you like to pay?
              </p>
              <div
                role="radiogroup"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {PAYMENT_MODE_OPTIONS.map((option) => {
                  const isActive = paymentMode === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => handleSelectMode(option.value)}
                      className={cn(
                        "flex min-h-[68px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer",
                        isActive
                          ? "border-[#155dfc] bg-[#f5f8ff]"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      )}
                    >
                      <span
                        className={cn(
                          "size-4 shrink-0 rounded-full bg-white",
                          isActive
                            ? "border-[5px] border-[#155dfc]"
                            : "border border-slate-300"
                        )}
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-slate-900">
                          {option.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {option.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {isPayLater ? (
              <>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 divide-y divide-slate-200">
                  <OfficeDetailRow label="Amount due at office">
                    <span className="font-mono text-sm font-semibold text-[#155dfc]">
                      {formatJmd(totalAmount)}
                    </span>
                  </OfficeDetailRow>
                  <OfficeDetailRow label="Where to pay">
                    {AMENITY_OFFICE_INFO.whereToPay}
                  </OfficeDetailRow>
                  <OfficeDetailRow label="Office hours">
                    {AMENITY_OFFICE_INFO.officeHours}
                  </OfficeDetailRow>
                  <OfficeDetailRow label="Accepted">
                    {AMENITY_OFFICE_INFO.accepted}
                  </OfficeDetailRow>
                  <OfficeDetailRow label="Pay by">
                    <span className="text-[#e7000b]">
                      {formatPayByLong(payByDate)}
                    </span>
                  </OfficeDetailRow>
                </div>

                <AmenityPaymentNotice title={`Your slot is held for ${PAY_LATER_HOLD_HOURS} hours`}>
                  Pay at the office before {formatPayByShort(payByDate)} to
                  confirm. Unpaid bookings are released automatically. Your
                  Access QR Pass is issued once payment is recorded — you can
                  still pay online from My Bookings.
                </AmenityPaymentNotice>
              </>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-900">
                    Select Payment Method
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsAddCardOpen(true)}
                    className="text-sm font-medium text-[#155dfc] hover:text-[#0b4fd8] cursor-pointer"
                  >
                    + Add Card
                  </button>
                </div>

                <div className="space-y-2">
                  {cards.map((card) => {
                    const isSelected = selectedCardId === card._id;
                    return (
                      <button
                        key={card._id}
                        type="button"
                        onClick={() => form.setValue("cardId", card._id)}
                        className={cn(
                          "flex min-h-16 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer",
                          isSelected
                            ? "border-[#155dfc] bg-[#f5f8ff]"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        )}
                      >
                        <CreditCard className="size-4 shrink-0 text-slate-600" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {card.brandName}
                          </p>
                          <p className="text-xs font-mono text-slate-900">
                            •••• {card.last4} · Exp {card.expiry}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {form.formState.errors.cardId && (
                  <p className="text-xs text-red-500">
                    {form.formState.errors.cardId.message}
                  </p>
                )}
              </div>
            )}

            <FormCheckbox
              control={form.control}
              name="agreeTerms"
              label="I agree to the Amenity Booking Terms & Conditions. The deposit is refundable after event, subject to no damages and satisfactory cleanup inspection."
              className="items-start gap-2.5"
              labelClassName="text-xs! font-normal! leading-4! text-slate-900! cursor-pointer max-w-[760px]"
              checkboxClassName="mt-0.5 size-3.5 rounded-[3px] border-slate-400 bg-white data-[state=checked]:bg-[#155dfc] data-[state=checked]:border-[#155dfc] data-[state=checked]:text-white"
            />

            {isPayLater ? (
              <Button
                type="submit"
                className="h-10 w-full rounded-lg bg-[#155dfc] hover:bg-[#0b4fd8] text-sm font-medium text-white"
              >
                Reserve Slot · Pay Later
              </Button>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  type="submit"
                  className="h-10 rounded-lg bg-[#155dfc] hover:bg-[#0b4fd8] text-sm font-medium text-white"
                >
                  Pay Now
                </Button>
                <Button
                  type="button"
                  onClick={onGenerateQr}
                  className="h-10 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-sm font-medium text-white"
                >
                  <QrCode className="size-4" />
                  <span>Generate QR</span>
                </Button>
              </div>
            )}
          </FieldGroup>
        </ReuseableForm>
      </div>

      <ReusableModal
        open={isAddCardOpen}
        onOpenChange={setIsAddCardOpen}
        maxWidth="sm:max-w-[440px]"
        className="bg-white text-black border-slate-200 rounded-2xl p-6"
        title="Add Payment Card"
        description="Save a debit or credit card for amenity reservations."
        footer={
          <div className="flex items-center justify-end gap-2.5 w-full">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsAddCardOpen(false)}
              className="border-slate-200 bg-white text-black"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="add-amenity-card-form"
              className="bg-[#0d5ef4] hover:bg-[#0b52d6] text-white"
            >
              Save Card
            </Button>
          </div>
        }
      >
        <ReuseableForm
          id="add-amenity-card-form"
          form={addCardForm}
          onSubmit={handleAddCardSubmit}
        >
          <FieldGroup className="gap-3.5">
            <FormInput
              control={addCardForm.control}
              name="cardHolder"
              label="Cardholder Name"
              placeholder="Jhon Doe"
              inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-black!"
            />
            <FormInput
              control={addCardForm.control}
              name="cardNumber"
              label="Card Number"
              placeholder="4532 •••• •••• 6486"
              inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-black!"
            />
            <div className="grid grid-cols-2 gap-3">
              <FormInput
                control={addCardForm.control}
                name="expiry"
                label="Expiry Date"
                placeholder="12/28"
                inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-black!"
              />
              <FormInput
                control={addCardForm.control}
                name="cvv"
                label="CVV"
                placeholder="123"
                inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-black!"
              />
            </div>
          </FieldGroup>
        </ReuseableForm>
      </ReusableModal>
    </div>
  );
};

export default AmenityPaymentView;
