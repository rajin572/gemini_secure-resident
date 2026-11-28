import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import PayDuesForm from "@/Components/Dashboard/Dues/PayDuesForm";
import {
  DUMMY_DUES_SUMMARY,
  DUMMY_PAYMENT_CARDS,
} from "@/Components/Dashboard/Dues/duesDummyData";
// import {
//   useGetDuesSummaryQuery,
//   useGetPaymentCardsQuery,
// } from "@/redux/features/dues/duesApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const PayDuesPage = () => {
  // TODO: wire to useGetDuesSummaryQuery and useGetPaymentCardsQuery once the endpoints exist.
  // const { data: summaryData, isFetching: isSummaryFetching } = useGetDuesSummaryQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const { data: cardsData, isFetching: isCardsFetching } = useGetPaymentCardsQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // if (isSummaryFetching || isCardsFetching || !summaryData?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const summary = summaryData.data;
  // const cards = cardsData?.data ?? [];
  const summary = DUMMY_DUES_SUMMARY;
  const cards = DUMMY_PAYMENT_CARDS;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/dues" label="Back to Community Dues" />
      <PayDuesForm summary={summary} cards={cards} />
    </PageWraper>
  );
};

export default PayDuesPage;
