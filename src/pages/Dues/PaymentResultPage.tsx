import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import PaymentResultHeader from "@/Components/Dashboard/Dues/PaymentResultHeader";
import PaymentResultDetails from "@/Components/Dashboard/Dues/PaymentResultDetails";
import PaymentResultActions from "@/Components/Dashboard/Dues/PaymentResultActions";
import { getDummyTransaction } from "@/Components/Dashboard/Dues/duesDummyData";
// import { useGetDuesTransactionDetailsQuery } from "@/redux/features/dues/duesApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const PaymentResultPage = () => {
  const { transactionId } = useParams<{ transactionId: string }>();

  // TODO: wire to useGetDuesTransactionDetailsQuery once the endpoint exists.
  // const { data, isFetching } = useGetDuesTransactionDetailsQuery(transactionId ?? "", {
  //   skip: !transactionId,
  //   refetchOnMountOrArgChange: true,
  // });
  // if (isFetching || !data?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const transaction = data.data;
  const transaction = getDummyTransaction(transactionId);

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseCard className="max-w-2xl overflow-hidden">
        <PaymentResultHeader status={transaction.status} />
        <PaymentResultDetails transaction={transaction} />
        <PaymentResultActions />
      </ReuseCard>
    </PageWraper>
  );
};

export default PaymentResultPage;
