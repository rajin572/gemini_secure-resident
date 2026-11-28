import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import PersonalInfoForm from "@/Components/Dashboard/Profile/PersonalInfoForm";
import { DUMMY_PROFILE } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetProfileQuery } from "@/redux/features/profile/profileApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const EditProfilePage = () => {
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
      <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
      <PersonalInfoForm profile={profile} />
    </PageWraper>
  );
};

export default EditProfilePage;
