import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ProfileHeroBanner from "@/Components/Dashboard/Profile/ProfileHeroBanner";
import ProfileSummaryCard from "@/Components/Dashboard/Profile/ProfileSummaryCard";
import QuickActionsCard from "@/Components/Dashboard/Profile/QuickActionsCard";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import {
  useGetEmergencyContactListQuery,
  useGetHouseholdListQuery,
  useGetVehicleListQuery,
} from "@/redux/features/profile/profileApi";
import { getPanicHoldSeconds } from "@/utils/panicHoldSetting";

const ProfilePage = () => {
  const { data, isLoading } = useGetMeQuery();
  const user = data?.data;
  const residentId = user?.resident?.id;

  // Only the totals are needed for the quick-action subtitles.
  const countArgs = { resident_id: residentId ?? 0, per_page: 1 };
  const countOptions = { skip: !residentId, refetchOnMountOrArgChange: true };
  const { data: household } = useGetHouseholdListQuery(countArgs, countOptions);
  const { data: vehicles } = useGetVehicleListQuery(countArgs, countOptions);
  const { data: contacts } = useGetEmergencyContactListQuery(countArgs, countOptions);

  if (isLoading || !user) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  const lotLabel = user.resident ? `Lot ${user.resident.lot_number}` : "";

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ProfileHeroBanner lotLabel={lotLabel} />
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ProfileSummaryCard user={user} lotLabel={lotLabel} />
        <QuickActionsCard
          context={{
            householdCount: household?.data?.total ?? 0,
            vehicleCount: vehicles?.data?.total ?? 0,
            emergencyContactCount: contacts?.data?.total ?? 0,
            panicHoldSeconds: getPanicHoldSeconds(),
          }}
        />
      </div>
    </PageWraper>
  );
};

export default ProfilePage;
