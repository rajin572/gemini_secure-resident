import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ProfileListHeader from "@/Components/Dashboard/Profile/ProfileListHeader";
import EmergencyContactsList from "@/Components/Dashboard/Profile/EmergencyContactsList";
import useResidentId from "@/hooks/useResidentId";
import { useGetEmergencyContactListQuery } from "@/redux/features/profile/profileApi";

const LIMIT = 10;

const EmergencyContactsPage = () => {
  const residentId = useResidentId();
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isFetching } = useGetEmergencyContactListQuery(
    { resident_id: residentId ?? 0, page: currentPage, per_page: LIMIT },
    { skip: !residentId, refetchOnMountOrArgChange: true },
  );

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
      <EmergencyContactsList
        contacts={data?.data?.data ?? []}
        isFetching={isFetching || !residentId}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={LIMIT}
        total={data?.data?.total ?? 0}
      />
    </PageWraper>
  );
};

export default EmergencyContactsPage;
