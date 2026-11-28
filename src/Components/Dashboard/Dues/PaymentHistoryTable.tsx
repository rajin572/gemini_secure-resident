import dayjs from "dayjs";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IDuesTransaction } from "@/types";
import TransactionAmount from "./TransactionAmount";
import TransactionStatusIcon from "./TransactionStatusIcon";
import { DUES_HISTORY_LIMIT, TRANSACTION_STATUS_META } from "./duesConstants";

interface PaymentHistoryTableProps {
  transactions: IDuesTransaction[];
  isFetching: boolean;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  total: number;
}

const columns: Column<IDuesTransaction>[] = [
  {
    header: "Date",
    accessorKey: "paidAt",
    width: "1%",
    cellClassName: "max-sm:hidden py-4 pr-2 pl-4 sm:pl-6",
    render: (_, row) => (
      <div className="w-12 text-xs font-bold leading-tight text-black">
        <p>{dayjs(row.paidAt).format("D MMM")}</p>
        <p>{dayjs(row.paidAt).format("YYYY")}</p>
      </div>
    ),
  },
  {
    header: "Transaction",
    accessorKey: "description",
    cellClassName: "py-4 pr-2 pl-4 sm:pl-2",
    render: (_, row) => (
      <div className="flex items-center gap-3">
        <TransactionStatusIcon status={row.status} />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-black">
            {TRANSACTION_STATUS_META[row.status].title}
          </p>
          <p className="text-[13px] text-black wrap-anywhere">
            {row.description}
            <span className="mx-1.5">&middot;</span>
            {row.receiptNumber}
          </p>
          <p className="text-xs font-semibold text-black sm:hidden">
            {dayjs(row.paidAt).format("D MMM YYYY")}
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
      <Button
        asChild
        variant="outline"
        size="sm"
        className="h-8 rounded-md border-slate-200 bg-white px-3 text-[13px] sm:px-4 font-medium text-black shadow-none hover:bg-slate-50 hover:text-black"
      >
        <Link to={`/admin/dues/payment-result/${row._id}`}>Receipt</Link>
      </Button>
    ),
  },
];

const PaymentHistoryTable = ({
  transactions,
  isFetching,
  currentPage,
  setCurrentPage,
  total,
}: PaymentHistoryTableProps) => {
  return (
    <ReuseCard className="overflow-hidden">
      {isFetching ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : (
        <ReusableTable
          data={transactions}
          columns={columns}
          scroll={false}
          pagination={total > DUES_HISTORY_LIMIT}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={DUES_HISTORY_LIMIT}
          total={total}
          headerClassName="hidden"
          rowClassName="border-slate-200 hover:bg-slate-50/70"
        />
      )}
    </ReuseCard>
  );
};

export default PaymentHistoryTable;
