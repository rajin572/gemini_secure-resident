import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import PersonalInfoForm from "@/Components/Dashboard/Profile/PersonalInfoForm";
import { useGetMeQuery } from "@/redux/features/auth/authApi";

const EditProfilePage = () => {
  const { data, isLoading } = useGetMeQuery();
  const user = data?.data;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
      {isLoading || !user ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : (
        <PersonalInfoForm user={user} />
      )}
    </PageWraper>
  );
};

export default EditProfilePage;
