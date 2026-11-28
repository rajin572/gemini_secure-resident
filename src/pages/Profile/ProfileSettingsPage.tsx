import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ProfileSettingsForm from "@/Components/Dashboard/Profile/ProfileSettingsForm";
import { DUMMY_APP_SETTINGS } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetAppSettingsQuery } from "@/redux/features/profile/profileApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const ProfileSettingsPage = () => {
  // TODO: wire to useGetAppSettingsQuery once the endpoint exists.
  // const { data, isFetching } = useGetAppSettingsQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // if (isFetching || !data?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const settings = data.data;
  const settings = DUMMY_APP_SETTINGS;

  return (
    <PageWraper className="min-h-0 space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Settings
        </h1>
      </div>
      <ProfileSettingsForm settings={settings} />
    </PageWraper>
  );
};

export default ProfileSettingsPage;
