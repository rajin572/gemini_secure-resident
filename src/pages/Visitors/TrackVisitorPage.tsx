import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import TrackVisitorHeader from "@/Components/Dashboard/Visitors/TrackVisitorHeader";
import VisitorTimeline from "@/Components/Dashboard/Visitors/VisitorTimeline";
import TrackVisitorActions from "@/Components/Dashboard/Visitors/TrackVisitorActions";
import { getDummyTracking } from "@/Components/Dashboard/Visitors/visitorDummyData";
// import { useGetVisitorTrackingQuery } from "@/redux/features/visitor/visitorApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const TrackVisitorPage = () => {
  const { visitorId } = useParams<{ visitorId: string }>();

  // TODO: wire to useGetVisitorTrackingQuery once the endpoint exists.
  // const { data, isFetching } = useGetVisitorTrackingQuery(visitorId ?? "", {
  //   skip: !visitorId,
  //   refetchOnMountOrArgChange: true,
  // });
  // if (isFetching || !data?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const tracking = data.data;
  const tracking = getDummyTracking(visitorId);

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/visitors" label="Back to Visitors" />
      <ReuseCard className="max-w-3xl overflow-hidden">
        <TrackVisitorHeader tracking={tracking} />
        <div className="p-5 sm:p-6">
          <VisitorTimeline events={tracking.events} />
          <TrackVisitorActions visitor={tracking.visitor} />
        </div>
      </ReuseCard>
    </PageWraper>
  );
};

export default TrackVisitorPage;
