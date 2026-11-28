import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CreditCard, QrCode } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormCheckbox,
  FormInput,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { FieldGroup } from "@/Components/ui/field";
import { Button } from "@/Components/ui/button";
import { IAmenityItem, ISavedPaymentCard } from "@/types";
import {
  addPaymentCardSchema,
  AddPaymentCardFormValues,
  amenityPaymentSchema,
  AmenityPaymentFormValues,
} from "@/schemas/community";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface AmenityPaymentViewProps {
  amenity: IAmenityItem;
  dateLabel: string;
  guestsCount: number;
  cards: ISavedPaymentCard[];
  onBack: () => void;
  onPaymentSuccess: () => void;
  onGenerateQr: () => void;
}

const AmenityPaymentView = ({
  amenity,
  dateLabel,
  guestsCount,
  cards,
  onBack,
  onPaymentSuccess,
  onGenerateQr,
}: AmenityPaymentViewProps) => {
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);

  const form = useForm<AmenityPaymentFormValues>({
    resolver: zodResolver(amenityPaymentSchema),
    defaultValues: {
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
  const totalAmount = amenity.feeAmount + amenity.bondAmount;

  const handlePayNow = (_values: AmenityPaymentFormValues) => {
    toast.success("Amenity reservation confirmed");
    onPaymentSuccess();
  };

  const handleAddCardSubmit = (_values: AddPaymentCardFormValues) => {
    toast.success("Card added (design preview)");
    addCardForm.reset();
    setIsAddCardOpen(false);
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#0d5ef4] transition-colors cursor-pointer"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to Schedule</span>
      </button>

      <div className="max-w-3xl rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Amenity Payment
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {amenity.name} · {dateLabel} · {guestsCount} Guests
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 p-4 space-y-1">
          <p className="text-xs text-slate-500">
            Total Fee &amp; Refundable Deposit
          </p>
          <p className="text-2xl font-bold font-mono text-slate-900">
            JMD ${totalAmount.toLocaleString()}
          </p>
          <p className="text-[11px] text-slate-400">
            Deposit is refundable after event, subject to no damages and cleanup
            inspection.
          </p>
        </div>

        <ReuseableForm form={form} onSubmit={handlePayNow}>
          <FieldGroup className="gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-800">
                  Select Payment Method
                </p>
                <button
                  type="button"
                  onClick={() => setIsAddCardOpen(true)}
                  className="text-xs font-semibold text-[#0d5ef4] hover:text-[#0b52d6] cursor-pointer"
                >
                  + Add Card
                </button>
              </div>

              <div className="space-y-2.5">
                {cards.map((card) => {
                  const isSelected = selectedCardId === card._id;
                  return (
                    <button
                      key={card._id}
                      type="button"
                      onClick={() => form.setValue("cardId", card._id)}
                      className={cn(
                        "w-full rounded-xl border px-4 py-3 flex items-center gap-3 text-left transition-colors cursor-pointer",
                        isSelected
                          ? "border-[#0d5ef4] bg-blue-50/30"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      )}
                    >
                      <CreditCard className="size-4 text-slate-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          {card.brandName}
                        </p>
                        <p className="text-[11px] text-slate-400 font-mono">
                          •••• {card.last4} · Exp {card.expiry}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <FormCheckbox
              control={form.control}
              name="agreeTerms"
              label="I agree to the Amenity Booking Terms & Conditions. The deposit is refundable after event, subject to no damages and satisfactory cleanup inspection."
              className="items-start gap-2.5"
              labelClassName="text-xs! font-normal! text-slate-600! cursor-pointer"
              checkboxClassName="mt-0.5 border-slate-300 bg-white data-[state=checked]:bg-[#0d5ef4] data-[state=checked]:border-[#0d5ef4] data-[state=checked]:text-white"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Button
                type="submit"
                className="h-10 rounded-lg bg-[#0d5ef4] hover:bg-[#0b52d6] text-xs font-semibold text-white"
              >
                Pay Now
              </Button>
              <Button
                type="button"
                onClick={onGenerateQr}
                className="h-10 rounded-lg bg-[#081326] hover:bg-[#10203d] text-xs font-semibold text-white"
              >
                <QrCode className="size-4" />
                <span>Generate QR</span>
              </Button>
            </div>
          </FieldGroup>
        </ReuseableForm>
      </div>

      <ReusableModal
        open={isAddCardOpen}
        onOpenChange={setIsAddCardOpen}
        maxWidth="sm:max-w-[440px]"
        className="bg-white text-slate-900 border-slate-200 rounded-2xl p-6"
        title="Add Payment Card"
        description="Save a debit or credit card for amenity reservations."
        footer={
          <div className="flex items-center justify-end gap-2.5 w-full">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsAddCardOpen(false)}
              className="border-slate-200 bg-white text-slate-700"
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
              inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-slate-900!"
            />
            <FormInput
              control={addCardForm.control}
              name="cardNumber"
              label="Card Number"
              placeholder="4532 •••• •••• 6486"
              inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-slate-900!"
            />
            <div className="grid grid-cols-2 gap-3">
              <FormInput
                control={addCardForm.control}
                name="expiry"
                label="Expiry Date"
                placeholder="12/28"
                inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-slate-900!"
              />
              <FormInput
                control={addCardForm.control}
                name="cvv"
                label="CVV"
                placeholder="123"
                inputClassName="h-10! py-0! bg-slate-50! border-slate-200! text-slate-900!"
              />
            </div>
          </FieldGroup>
        </ReuseableForm>
      </ReusableModal>
    </div>
  );
};

export default AmenityPaymentView;
