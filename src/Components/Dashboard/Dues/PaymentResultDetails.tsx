import { ReactNode } from "react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { IDuesTransaction } from "@/types";
import { formatCurrency } from "@/utils/formatMoney";
import { formatReceiptDateTime } from "@/utils/dateFormet";
import { TRANSACTION_STATUS_META } from "./duesConstants";

interface DetailRowProps {
  label: string;
  children: ReactNode;
  valueClassName?: string;
}

const DetailRow = ({ label, children, valueClassName }: DetailRowProps) => (
  <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-3 last:border-b-0">
    <dt className="text-sm text-black">{label}</dt>
    <dd
      className={cn(
        "text-right text-sm font-medium text-black",
        valueClassName
      )}
    >
      {children}
    </dd>
  </div>
);

interface PaymentResultDetailsProps {
  transaction: IDuesTransaction;
}

const PaymentResultDetails = ({ transaction }: PaymentResultDetailsProps) => {
  const meta = TRANSACTION_STATUS_META[transaction.status];
  const StatusIcon = meta.icon;

  return (
    <dl className="px-5">
      <DetailRow label="Receipt Number" valueClassName="font-mono">
        {transaction.receiptNumber}
      </DetailRow>
      <DetailRow label="Payment Date">
        {formatReceiptDateTime(transaction.paidAt)}
      </DetailRow>
      <DetailRow
        label="Amount Paid"
        valueClassName={cn("font-mono text-lg font-bold", meta.amountClassName)}
      >
        {formatCurrency(transaction.amount, transaction.currency)}
      </DetailRow>
      <DetailRow label="Payment Method">{transaction.paymentMethodLabel}</DetailRow>
      <DetailRow label="Description">{transaction.description}</DetailRow>
      <DetailRow label="Status">
        <Tag
          className={cn(
            "gap-1.5 rounded-md px-3 py-1.5",
            meta.resultTagClassName
          )}
        >
          <StatusIcon className="size-3.5" />
          {meta.resultTagLabel}
        </Tag>
      </DetailRow>
    </dl>
  );
};

export default PaymentResultDetails;
