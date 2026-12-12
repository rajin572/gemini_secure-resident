import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import TrackVisitorHeader from "@/Components/Dashboard/Visitors/TrackVisitorHeader";
import VisitorTimeline from "@/Components/Dashboard/Visitors/VisitorTimeline";
import TrackVisitorActions from "@/Components/Dashboard/Visitors/TrackVisitorActions";
import { useGetVisitorDetailsQuery } from "@/redux/features/visitor/visitorApi";

const TrackVisitorPage = () => {
  const { visitorId } = useParams<{ visitorId: string }>();
  const { data, isFetching } = useGetVisitorDetailsQuery(visitorId ?? "", {
    skip: !visitorId,
    refetchOnMountOrArgChange: true,
  });
  const visitor = data?.data;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/visitors" label="Back to Visitors" />
      {isFetching ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : !visitor ? (
        <div className="py-10 text-center text-sm text-slate-500">
          Visitor not found.
        </div>
      ) : (
        <ReuseCard className="max-w-3xl overflow-hidden">
          <TrackVisitorHeader visitor={visitor} />
          <div className="p-5 sm:p-6">
            <VisitorTimeline visitor={visitor} />
            <TrackVisitorActions visitor={visitor} />
          </div>
        </ReuseCard>
      )}
    </PageWraper>
  );
};

export default TrackVisitorPage;
