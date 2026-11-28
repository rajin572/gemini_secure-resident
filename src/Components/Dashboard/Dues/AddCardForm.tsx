import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import {
  FormCheckbox,
  FormInput,
  ReuseableForm,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import {
  lightInputClass,
  lightLabelClass,
  outlineButtonClass,
  primaryButtonClass,
} from "@/Components/Dashboard/shared/formStyles";
import { cn } from "@/lib/utils";
import { addCardSchema, AddCardFormValues } from "@/schemas/addCard";
// import { useAddPaymentCardMutation } from "@/redux/features/dues/duesApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface AddCardFormProps {
  backTo: string;
}

const monoInputClass = cn(lightInputClass, "font-mono");

const AddCardForm = ({ backTo }: AddCardFormProps) => {
  const navigate = useNavigate();
  const form = useForm<AddCardFormValues>({
    resolver: zodResolver(addCardSchema),
    defaultValues: {
      cardholderName: "Jhon Doe",
      cardNumber: "",
      expiry: "",
      cvv: "",
      bankName: "ScotiaBank Jamaica",
      nickname: "",
      isDefault: true,
    },
  });

  // TODO: wire to useAddPaymentCardMutation once the endpoint exists.
  // const [addPaymentCard] = useAddPaymentCardMutation();

  const handleSubmit = async (_values: AddCardFormValues) => {
    // const res = await tryCatchWrapper(
    //   addPaymentCard,
    //   {
    //     body: {
    //       ..._values,
    //       cardNumber: _values.cardNumber.replace(/\s/g, ""),
    //       nickname: _values.nickname || undefined,
    //     },
    //   },
    //   { toastLoadingMessage: "Saving card..." }
    // );
    // if (res?.success) {
    //   navigate(backTo);
    // }
    navigate(backTo);
  };

  return (
    <ReuseCard className="max-w-3xl p-5 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-black">
        Add New Card
      </h2>

      <ReuseableForm
        id="add-card-form"
        form={form}
        onSubmit={handleSubmit}
        className="mt-3"
      >
        <FieldGroup className="gap-4">
          <FormInput
            control={form.control}
            name="cardholderName"
            label="Cardholder Full Name"
            labelClassName={lightLabelClass}
            placeholder="e.g. Jhon Doe"
            inputClassName={lightInputClass}
          />
          <FormInput
            control={form.control}
            name="cardNumber"
            label="Card Number"
            labelClassName={lightLabelClass}
            placeholder="e.g. 6569 5654 8765 6297"
            inputClassName={monoInputClass}
          />
          <div className="grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2">
            <FormInput
              control={form.control}
              name="expiry"
              label="Expires (MM/YY)"
              labelClassName={lightLabelClass}
              placeholder="09/28"
              inputClassName={monoInputClass}
            />
            <FormInput
              control={form.control}
              name="cvv"
              type="password"
              label="CVV / CVC"
              labelClassName={lightLabelClass}
              placeholder="•••"
              inputClassName={monoInputClass}
            />
          </div>
          <FormInput
            control={form.control}
            name="bankName"
            label="Issuing Bank"
            labelClassName={lightLabelClass}
            placeholder="e.g. ScotiaBank Jamaica"
            inputClassName={lightInputClass}
          />
          <FormInput
            control={form.control}
            name="nickname"
            label="Cardholder Nickname (Optional)"
            labelClassName={lightLabelClass}
            placeholder="e.g. Household Bill Card"
            inputClassName={lightInputClass}
          />

          <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
            <FormCheckbox
              control={form.control}
              name="isDefault"
              labelClassName="flex-col items-start gap-0 text-xs font-semibold text-black"
              label={
                <>
                  <span>Set as Default Payment Card</span>
                  <span className="font-normal text-black">
                    Used automatically for monthly AutoPay &amp; 1-Tap
                    Assessment
                  </span>
                </>
              }
              checkboxClassName="border-[#155dfc] bg-white data-[state=checked]:bg-[#155dfc]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:max-w-130">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(backTo)}
              className={cn(outlineButtonClass, "w-full")}
            >
              Cancel
            </Button>
            <Button type="submit" className={primaryButtonClass}>
              Save Card
            </Button>
          </div>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default AddCardForm;
