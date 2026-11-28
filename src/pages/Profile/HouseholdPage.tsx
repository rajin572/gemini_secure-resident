import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ProfileListHeader from "@/Components/Dashboard/Profile/ProfileListHeader";
import HouseholdMembersList from "@/Components/Dashboard/Profile/HouseholdMembersList";
import { DUMMY_FAMILY_MEMBERS } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetFamilyMembersQuery } from "@/redux/features/profile/profileApi";

const HouseholdPage = () => {
  // TODO: wire to useGetFamilyMembersQuery once the endpoint exists.
  // const { data, isFetching } = useGetFamilyMembersQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const members = data?.data ?? [];
  const isFetching = false;
  const members = DUMMY_FAMILY_MEMBERS;

  return (
    <PageWraper className="min-h-0 space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="space-y-3">
        <ReuseBackLink to="/admin/profile" label="Back to My Profile" />
        <ProfileListHeader
          title="Household Overview"
          description="Manage your household members."
          addLabel="Add Household Member"
          addTo="/admin/profile/household/add"
        />
      </div>
      <HouseholdMembersList members={members} isFetching={isFetching} />
    </PageWraper>
  );
};

export default HouseholdPage;
