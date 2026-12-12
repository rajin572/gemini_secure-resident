import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import VehicleForm from "@/Components/Dashboard/Profile/VehicleForm";
import { useGetVehicleDetailsQuery } from "@/redux/features/profile/profileApi";

const VehicleFormPage = () => {
  const { vehicleId } = useParams<{ vehicleId: string }>();

  const { data, isFetching } = useGetVehicleDetailsQuery(vehicleId ?? "", {
    skip: !vehicleId,
    refetchOnMountOrArgChange: true,
  });
  const vehicle = data?.data;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/profile/vehicles" label="Back to My Profile" />
      {vehicleId && (isFetching || !vehicle) ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : (
        <VehicleForm key={vehicle?.id ?? "new"} vehicle={vehicle} />
      )}
    </PageWraper>
  );
};

export default VehicleFormPage;
