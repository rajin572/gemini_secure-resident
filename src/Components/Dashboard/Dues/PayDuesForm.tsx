import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { ReuseableForm } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import { primaryButtonClass } from "@/Components/Dashboard/shared/formStyles";
import { payDuesSchema, PayDuesFormValues } from "@/schemas/payDues";
import { IDuesSummary, IPaymentCard } from "@/types";
import { formatCurrency } from "@/utils/formatMoney";
import PayDuesHeader from "./PayDuesHeader";
import PaymentOptionField from "./PaymentOptionField";
import PaymentSummaryBox from "./PaymentSummaryBox";
import PaymentMethodField from "./PaymentMethodField";
import PaymentInfoNote from "./PaymentInfoNote";
import { DUMMY_DUES_TRANSACTIONS } from "./duesDummyData";
import { getInstallmentAmount } from "./duesUtils";
// import { usePayDuesMutation } from "@/redux/features/dues/duesApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface PayDuesFormProps {
  summary: IDuesSummary;
  cards: IPaymentCard[];
}

const PayDuesForm = ({ summary, cards }: PayDuesFormProps) => {
  const navigate = useNavigate();
  const defaultCard = cards.find((card) => card.isDefault) ?? cards[0];

  const form = useForm<PayDuesFormValues>({
    resolver: zodResolver(payDuesSchema),
    defaultValues: {
      installmentPercent: 100,
      cardId: defaultCard?._id ?? "",
    },
  });

  // TODO: wire to usePayDuesMutation once the endpoint exists.
  // const [payDues] = usePayDuesMutation();

  const installmentPercent = form.watch("installmentPercent");
  const payingNow = getInstallmentAmount(summary.amountDue, installmentPercent);

  const handleSubmit = async (_values: PayDuesFormValues) => {
    // const res = await tryCatchWrapper(
    //   payDues,
    //   { body: _values },
    //   { toastLoadingMessage: "Authorizing payment..." }
    // );
    // if (res?.success) {
    //   navigate(`/admin/dues/payment-result/${res.data._id}`);
    // }
    navigate(`/admin/dues/payment-result/${DUMMY_DUES_TRANSACTIONS[0]._id}`);
  };

  return (
    <ReuseCard className="max-w-3xl p-5 sm:p-8">
      <PayDuesHeader summary={summary} />

      <ReuseableForm
        id="pay-dues-form"
        form={form}
        onSubmit={handleSubmit}
        className="mt-5"
      >
        <FieldGroup className="gap-5">
          <PaymentOptionField
            control={form.control}
            totalDue={summary.amountDue}
            currency={summary.currency}
          />
          <PaymentSummaryBox
            currency={summary.currency}
            totalDue={summary.amountDue}
            payingNow={payingNow}
            installmentPercent={installmentPercent}
          />
          <PaymentMethodField control={form.control} cards={cards} />
          <PaymentInfoNote />
          <Button type="submit" className={primaryButtonClass}>
            {`Authorize Payment · ${formatCurrency(payingNow, summary.currency)}`}
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default PayDuesForm;
