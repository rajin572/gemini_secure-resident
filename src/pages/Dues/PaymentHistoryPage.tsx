import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import PaymentHistoryHeader from "@/Components/Dashboard/Dues/PaymentHistoryHeader";
import PaymentHistoryTable from "@/Components/Dashboard/Dues/PaymentHistoryTable";
import { DUMMY_DUES_TRANSACTIONS } from "@/Components/Dashboard/Dues/duesDummyData";
// import { useGetDuesTransactionsQuery } from "@/redux/features/dues/duesApi";
// import { DUES_HISTORY_LIMIT } from "@/Components/Dashboard/Dues/duesConstants";

const PaymentHistoryPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  // TODO: change to `const [search, setSearch]` when wiring useGetDuesTransactionsQuery.
  const [, setSearch] = useState("");

  // TODO: wire to useGetDuesTransactionsQuery once the endpoint exists.
  // const { data, isFetching } = useGetDuesTransactionsQuery(
  //   {
  //     page: currentPage,
  //     limit: DUES_HISTORY_LIMIT,
  //     searchTerm: search.length > 0 ? search : undefined,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const transactions = data?.data?.data ?? [];
  // const total = data?.data?.meta?.total ?? 0;
  const isFetching = false;
  const transactions = DUMMY_DUES_TRANSACTIONS;
  const total = transactions.length;

  return (
    <PageWraper className="min-h-0 space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="space-y-3">
        <ReuseBackLink to="/admin/dues" label="Back to Community Dues" />
        <PaymentHistoryHeader
          onSearch={setSearch}
          setCurrentPage={setCurrentPage}
        />
      </div>
      <PaymentHistoryTable
        transactions={transactions}
        isFetching={isFetching}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        total={total}
      />
    </PageWraper>
  );
};

export default PaymentHistoryPage;
