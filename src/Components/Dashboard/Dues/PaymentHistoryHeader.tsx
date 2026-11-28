import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";

interface PaymentHistoryHeaderProps {
  onSearch: (value: string) => void;
  setCurrentPage: (page: number) => void;
}

const PaymentHistoryHeader = ({
  onSearch,
  setCurrentPage,
}: PaymentHistoryHeaderProps) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Payment History
        </h1>
        <p className="mt-0.5 text-sm text-black">
          View all your community dues payments.
        </p>
      </div>
      <ReuseSearchInput
        className="w-full sm:w-72"
        placeholder="Search payments..."
        setSearch={onSearch}
        setPage={setCurrentPage}
        inputClassName="h-10! rounded-lg! border-slate-200! bg-white! text-sm! text-black! placeholder:text-slate-400!"
      />
    </div>
  );
};

export default PaymentHistoryHeader;
