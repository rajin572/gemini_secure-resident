import { ChevronRight, CreditCard, SlidersHorizontal, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IDuesSummary } from "@/types";
import { formatCurrency } from "@/utils/formatMoney";
import { formatDayMonthYear } from "@/utils/dateFormet";
import { ACCOUNT_STATUS_META } from "./duesConstants";

interface CurrentDueCardProps {
  summary: IDuesSummary;
}

const CurrentDueCard = ({ summary }: CurrentDueCardProps) => {
  const status = ACCOUNT_STATUS_META[summary.accountStatus];

  return (
    <ReuseCard className="p-5 sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#ef2b2d] text-xl font-bold text-white">
            G
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-black">
              Current Amount Due
            </p>
            <p className="font-mono text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl">
              {formatCurrency(summary.amountDue, summary.currency)}
            </p>
            <p className="mt-1 text-sm text-black">
              Includes outstanding dues and any applicable fees.
            </p>
          </div>
        </div>

        <div className="flex gap-8 border-t border-slate-200 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div>
            <p className="text-sm text-black">Due Date</p>
            <p className="mt-0.5 text-base font-semibold text-black">
              {formatDayMonthYear(summary.dueDate)}
            </p>
          </div>
          <div>
            <p className="text-sm text-black">Account Status</p>
            <p
              className={`mt-0.5 flex items-center gap-1.5 text-base font-semibold ${status.className}`}
            >
              <TriangleAlert className="size-4" />
              <span>{status.label}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Button
          asChild
          className="h-11 rounded-md bg-[#ef2b2d] text-sm font-semibold text-white hover:bg-[#d82325]"
        >
          <Link to="/admin/dues/pay">
            <CreditCard className="size-4" />
            <span>Pay Dues</span>
            <ChevronRight className="-ml-1 size-3.5" />
          </Link>
        </Button>
        <Button
          asChild
          className="h-11 rounded-md bg-[#0d5bff] text-sm font-semibold text-white hover:bg-[#0a4ad6]"
        >
          <Link to="/admin/dues/autopay">
            <SlidersHorizontal className="size-4" />
            <span>Setup Autopay</span>
          </Link>
        </Button>
      </div>
    </ReuseCard>
  );
};

export default CurrentDueCard;
