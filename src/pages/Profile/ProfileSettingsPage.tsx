import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ProfileSettingsForm from "@/Components/Dashboard/Profile/ProfileSettingsForm";

const ProfileSettingsPage = () => {
  return (
    <PageWraper className="min-h-0 space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Settings
        </h1>
      </div>
      <ProfileSettingsForm />
    </PageWraper>
  );
};

export default ProfileSettingsPage;
