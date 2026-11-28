import { IDuesSummary } from "@/types";
import { formatCurrency } from "@/utils/formatMoney";
import { formatDayMonthYear } from "@/utils/dateFormet";

interface PayDuesHeaderProps {
  summary: IDuesSummary;
}

const PayDuesHeader = ({ summary }: PayDuesHeaderProps) => {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-black">
          Community Dues Payment
        </h2>
        <p className="mt-0.5 text-sm text-black">
          {`${summary.lotLabel} · ${summary.communityName} · Due ${formatDayMonthYear(summary.dueDate)}`}
        </p>
      </div>
      <div className="min-[480px]:text-right">
        <p className="text-sm text-black">Current Amount Due</p>
        <p className="font-mono text-2xl font-bold tracking-tight text-black">
          {formatCurrency(summary.amountDue, summary.currency)}
        </p>
      </div>
    </div>
  );
};

export default PayDuesHeader;
