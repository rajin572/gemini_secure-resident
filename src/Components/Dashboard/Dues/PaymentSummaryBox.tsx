import { formatCurrency } from "@/utils/formatMoney";

interface PaymentSummaryBoxProps {
  currency: string;
  totalDue: number;
  payingNow: number;
  installmentPercent: number;
}

const PaymentSummaryBox = ({
  currency,
  totalDue,
  payingNow,
  installmentPercent,
}: PaymentSummaryBoxProps) => {
  const remaining = Math.max(totalDue - payingNow, 0);
  const remainingLabel =
    remaining === 0
      ? `${formatCurrency(remaining, currency)} (Cleared)`
      : formatCurrency(remaining, currency);

  const rows = [
    { label: "Installment Rate", value: `${installmentPercent}% of Total Assessment` },
    { label: "Amount Due Today", value: formatCurrency(payingNow, currency) },
    { label: "Remaining Balance After", value: remainingLabel },
  ];

  return (
    <dl className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-black">
      {rows.map((row, index) => (
        <div
          key={row.label}
          className="flex items-center justify-between gap-4"
        >
          <dt>{row.label}</dt>
          <dd className={index === 0 ? "font-semibold" : "font-medium"}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default PaymentSummaryBox;
