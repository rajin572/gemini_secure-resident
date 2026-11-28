import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import DuesHeroBanner from "@/Components/Dashboard/Dues/DuesHeroBanner";
import CurrentDueCard from "@/Components/Dashboard/Dues/CurrentDueCard";
import DuesNotice from "@/Components/Dashboard/Dues/DuesNotice";
import RecentTransactionsCard from "@/Components/Dashboard/Dues/RecentTransactionsCard";
import {
  DUMMY_DUES_SUMMARY,
  DUMMY_DUES_TRANSACTIONS,
} from "@/Components/Dashboard/Dues/duesDummyData";
// import {
//   useGetDuesSummaryQuery,
//   useGetDuesTransactionsQuery,
// } from "@/redux/features/dues/duesApi";
// import { DUES_RECENT_LIMIT } from "@/Components/Dashboard/Dues/duesConstants";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const DuesPage = () => {
  // TODO: wire to useGetDuesSummaryQuery and useGetDuesTransactionsQuery once the endpoints exist.
  // const { data: summaryData, isFetching: isSummaryFetching } = useGetDuesSummaryQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const { data: transactionsData, isFetching } = useGetDuesTransactionsQuery(
  //   { page: 1, limit: DUES_RECENT_LIMIT },
  //   { refetchOnMountOrArgChange: true }
  // );
  // if (isSummaryFetching || !summaryData?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const summary = summaryData.data;
  // const transactions = transactionsData?.data?.data ?? [];
  const isFetching = false;
  const summary = DUMMY_DUES_SUMMARY;
  const transactions = DUMMY_DUES_TRANSACTIONS;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <DuesHeroBanner
        communityName={summary.communityName}
        lotLabel={summary.lotLabel}
      />
      <CurrentDueCard summary={summary} />
      <DuesNotice />
      <RecentTransactionsCard
        transactions={transactions}
        isFetching={isFetching}
      />
    </PageWraper>
  );
};

export default DuesPage;
