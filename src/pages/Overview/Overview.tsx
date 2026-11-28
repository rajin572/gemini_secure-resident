import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import HomeHeader from "@/Components/Dashboard/Overview/HomeHeader";
import EstateHeroBanner from "@/Components/Dashboard/Overview/EstateHeroBanner";
import CommunityDuesCard from "@/Components/Dashboard/Overview/CommunityDuesCard";
import EmergencyHelpCard from "@/Components/Dashboard/Overview/EmergencyHelpCard";
import CommunityNoticeBanner from "@/Components/Dashboard/Overview/CommunityNoticeBanner";
import QuickActionsCard from "@/Components/Dashboard/Overview/QuickActionsCard";
import RecentActivityCard from "@/Components/Dashboard/Overview/RecentActivityCard";
import { DUMMY_RESIDENT_HOME_OVERVIEW } from "@/Components/Dashboard/Overview/homeDummyData";
// import { useGetResidentHomeOverviewQuery } from "@/redux/features/dashboard/dashboardApi";

const OverviewPage = () => {
  // TODO: wire to useGetResidentHomeOverviewQuery once the endpoint exists.
  // const { data, isFetching } = useGetResidentHomeOverviewQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const homeData = data?.data;
  const isFetching = false;
  const homeData = DUMMY_RESIDENT_HOME_OVERVIEW;

  if (isFetching) {
    return (
      <PageWraper>
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      </PageWraper>
    );
  }

  return (
    <PageWraper className="p-4 sm:p-6 lg:p-8 space-y-5 min-h-0">
      <HomeHeader
        residentName={homeData.residentName}
        lotLabel={homeData.lotLabel}
        communityName={homeData.communityName}
      />

      <EstateHeroBanner communityName={homeData.communityName} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <CommunityDuesCard
          currency={homeData.dues.currency}
          amount={homeData.dues.amount}
          dueDateLabel={homeData.dues.dueDateLabel}
        />
        <EmergencyHelpCard
          headline={homeData.support.headline}
          subtitle={homeData.support.subtitle}
        />
      </div>

      <CommunityNoticeBanner notice={homeData.notice} />

      <QuickActionsCard />

      <RecentActivityCard items={homeData.recentActivity} />
    </PageWraper>
  );
};

export default OverviewPage;
