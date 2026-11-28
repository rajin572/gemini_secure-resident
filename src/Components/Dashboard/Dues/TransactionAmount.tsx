import { cn } from "@/lib/utils";
import { IDuesTransaction } from "@/types";
import { formatCurrency } from "@/utils/formatMoney";
import { TRANSACTION_STATUS_META } from "./duesConstants";

interface TransactionAmountProps {
  transaction: IDuesTransaction;
}

const TransactionAmount = ({ transaction }: TransactionAmountProps) => {
  const meta = TRANSACTION_STATUS_META[transaction.status];

  return (
    <div className="whitespace-nowrap text-right">
      <p className={cn("font-mono text-[13px] font-bold", meta.amountClassName)}>
        {formatCurrency(transaction.amount, transaction.currency)}
      </p>
      <p className={cn("text-xs font-medium", meta.amountClassName)}>
        {meta.label}
      </p>
    </div>
  );
};

export default TransactionAmount;
