import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import VisitorPassHeader from "@/Components/Dashboard/Visitors/VisitorPassHeader";
import VisitorQrPanel from "@/Components/Dashboard/Visitors/VisitorQrPanel";
import VisitorPassDetails from "@/Components/Dashboard/Visitors/VisitorPassDetails";
import VisitorPassActions from "@/Components/Dashboard/Visitors/VisitorPassActions";
import { getDummyVisitor } from "@/Components/Dashboard/Visitors/visitorDummyData";
// import { useGetVisitorDetailsQuery } from "@/redux/features/visitor/visitorApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const VisitorPassPage = () => {
  const { visitorId } = useParams<{ visitorId: string }>();

  // TODO: wire to useGetVisitorDetailsQuery once the endpoint exists.
  // const { data, isFetching } = useGetVisitorDetailsQuery(visitorId ?? "", {
  //   skip: !visitorId,
  //   refetchOnMountOrArgChange: true,
  // });
  // if (isFetching || !data?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const visitor = data.data;
  const visitor = getDummyVisitor(visitorId);

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/visitors" label="Back to Visitors" />
      <ReuseCard className="max-w-3xl overflow-hidden">
        <VisitorPassHeader status={visitor.status} />
        <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[minmax(0,360px)_1fr] md:gap-8">
          <VisitorQrPanel visitor={visitor} />
          <VisitorPassDetails visitor={visitor} />
        </div>
        <VisitorPassActions visitor={visitor} />
      </ReuseCard>
    </PageWraper>
  );
};

export default VisitorPassPage;
