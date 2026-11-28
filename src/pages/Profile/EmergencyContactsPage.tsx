import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ProfileListHeader from "@/Components/Dashboard/Profile/ProfileListHeader";
import EmergencyContactsList from "@/Components/Dashboard/Profile/EmergencyContactsList";
import { DUMMY_EMERGENCY_CONTACTS } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetEmergencyContactsQuery } from "@/redux/features/profile/profileApi";

const EmergencyContactsPage = () => {
  // TODO: wire to useGetEmergencyContactsQuery once the endpoint exists.
  // const { data, isFetching } = useGetEmergencyContactsQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const contacts = data?.data ?? [];
  const isFetching = false;
  const contacts = DUMMY_EMERGENCY_CONTACTS;

  return (
    <PageWraper className="min-h-0 space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="space-y-3">
        <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
        <ProfileListHeader
          title="Emergency Contacts"
          description="These contacts can be notified in an emergency."
          addLabel="Add Emergency Contact"
          addTo="/admin/profile/emergency-contacts/add"
        />
      </div>
      <EmergencyContactsList contacts={contacts} isFetching={isFetching} />
    </PageWraper>
  );
};

export default EmergencyContactsPage;
