import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ProfileHeroBanner from "@/Components/Dashboard/Profile/ProfileHeroBanner";
import ProfileSummaryCard from "@/Components/Dashboard/Profile/ProfileSummaryCard";
import QuickActionsCard from "@/Components/Dashboard/Profile/QuickActionsCard";
import { DUMMY_PROFILE } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetProfileQuery } from "@/redux/features/profile/profileApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const ProfilePage = () => {
  // TODO: wire to useGetProfileQuery once the endpoint exists.
  // const { data, isFetching } = useGetProfileQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // if (isFetching || !data?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const profile = data.data;
  const profile = DUMMY_PROFILE;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ProfileHeroBanner lotLabel={profile.lotLabel} />
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ProfileSummaryCard profile={profile} />
        <QuickActionsCard profile={profile} />
      </div>
    </PageWraper>
  );
};

export default ProfilePage;
