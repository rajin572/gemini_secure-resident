import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ProfileListHeader from "@/Components/Dashboard/Profile/ProfileListHeader";
import VehiclesList from "@/Components/Dashboard/Profile/VehiclesList";
import useResidentId from "@/hooks/useResidentId";
import { useGetVehicleListQuery } from "@/redux/features/profile/profileApi";

const LIMIT = 10;

const VehiclesPage = () => {
  const residentId = useResidentId();
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isFetching } = useGetVehicleListQuery(
    { resident_id: residentId ?? 0, page: currentPage, per_page: LIMIT },
    { skip: !residentId, refetchOnMountOrArgChange: true },
  );

  return (
    <PageWraper className="min-h-0 space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="space-y-3">
        <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
        <ProfileListHeader
          title="My Vehicles"
          description="Manage the vehicles registered to your household."
          addLabel="Add Vehicle"
          addTo="/admin/profile/vehicles/add"
        />
      </div>
      <VehiclesList
        vehicles={data?.data?.data ?? []}
        isFetching={isFetching || !residentId}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={LIMIT}
        total={data?.data?.total ?? 0}
      />
    </PageWraper>
  );
};

export default VehiclesPage;
