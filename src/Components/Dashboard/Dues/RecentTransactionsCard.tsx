import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IDuesTransaction } from "@/types";
import { formatDayMonthYear } from "@/utils/dateFormet";
import TransactionAmount from "./TransactionAmount";
import TransactionStatusIcon from "./TransactionStatusIcon";
import { TRANSACTION_STATUS_META } from "./duesConstants";

interface RecentTransactionsCardProps {
  transactions: IDuesTransaction[];
  isFetching: boolean;
}

const columns: Column<IDuesTransaction>[] = [
  {
    header: "Transaction",
    accessorKey: "description",
    cellClassName: "px-4 py-4 sm:px-6",
    render: (_, row) => (
      <div className="flex items-center gap-3">
        <TransactionStatusIcon status={row.status} />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-black">
            {TRANSACTION_STATUS_META[row.status].title}
          </p>
          <p className="text-[13px] text-black">
            {row.description}
            <span className="mx-1.5">&middot;</span>
            {formatDayMonthYear(row.paidAt)}
          </p>
        </div>
      </div>
    ),
  },
  {
    header: "Amount",
    accessorKey: "amount",
    width: "1%",
    cellClassName: "px-2 py-4",
    render: (_, row) => <TransactionAmount transaction={row} />,
  },
  {
    header: "Receipt",
    accessorKey: "_id",
    width: "1%",
    cellClassName: "py-4 pr-4 pl-2 sm:pr-6",
    render: (_, row) => (
      <Link
        to={`/admin/dues/payment-result/${row._id}`}
        className="text-sm font-medium text-[#155dfc] hover:underline"
      >
        Receipt
      </Link>
    ),
  },
];

const RecentTransactionsCard = ({
  transactions,
  isFetching,
}: RecentTransactionsCardProps) => {
  return (
    <ReuseCard className="overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 sm:px-6">
        <h2 className="text-base font-semibold text-black">
          Recent Transactions
        </h2>
        <Link
          to="/admin/dues/history"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#155dfc] hover:underline"
        >
          <span>View All</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="border-t border-slate-200">
        {isFetching ? (
          <div className="flex justify-center py-16">
            <SpinLoader />
          </div>
        ) : (
          <ReusableTable
            data={transactions}
            columns={columns}
            scroll={false}
            headerClassName="hidden"
            rowClassName="border-slate-200 hover:bg-slate-50/70"
          />
        )}
      </div>
    </ReuseCard>
  );
};

export default RecentTransactionsCard;
