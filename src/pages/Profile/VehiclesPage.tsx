import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ProfileListHeader from "@/Components/Dashboard/Profile/ProfileListHeader";
import VehiclesList from "@/Components/Dashboard/Profile/VehiclesList";
import { DUMMY_VEHICLES } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetVehiclesQuery } from "@/redux/features/profile/profileApi";

const VehiclesPage = () => {
  // TODO: wire to useGetVehiclesQuery once the endpoint exists.
  // const { data, isFetching } = useGetVehiclesQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const vehicles = data?.data ?? [];
  const isFetching = false;
  const vehicles = DUMMY_VEHICLES;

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
      <VehiclesList vehicles={vehicles} isFetching={isFetching} />
    </PageWraper>
  );
};

export default VehiclesPage;
