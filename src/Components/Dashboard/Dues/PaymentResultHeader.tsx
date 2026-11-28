import { cn } from "@/lib/utils";
import { DuesPaymentStatus } from "@/types";
import { TRANSACTION_STATUS_META } from "./duesConstants";

interface PaymentResultHeaderProps {
  status: DuesPaymentStatus;
}

const PaymentResultHeader = ({ status }: PaymentResultHeaderProps) => {
  const meta = TRANSACTION_STATUS_META[status];
  const Icon = meta.icon;

  return (
    <div
      className={cn(
        "flex flex-col items-center border-b border-slate-200 px-5 py-6 text-center",
        meta.resultHeaderClassName
      )}
    >
      <span
        className={cn(
          "flex size-12 items-center justify-center rounded-full text-white",
          meta.resultIconClassName
        )}
      >
        <Icon className="size-6" />
      </span>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-black">
        {meta.resultTitle}
      </h1>
      <p className="mt-1 text-sm text-black">{meta.resultMessage}</p>
    </div>
  );
};

export default PaymentResultHeader;
