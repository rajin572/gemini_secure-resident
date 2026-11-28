import { cn } from "@/lib/utils";
import { DuesPaymentStatus } from "@/types";
import { TRANSACTION_STATUS_META } from "./duesConstants";

interface TransactionStatusIconProps {
  status: DuesPaymentStatus;
}

const TransactionStatusIcon = ({ status }: TransactionStatusIconProps) => {
  const meta = TRANSACTION_STATUS_META[status];
  const Icon = meta.icon;

  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg",
        meta.iconBoxClassName
      )}
    >
      <Icon className="size-4" />
    </span>
  );
};

export default TransactionStatusIcon;
