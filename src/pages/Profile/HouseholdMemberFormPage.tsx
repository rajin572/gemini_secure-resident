import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import FamilyMemberForm from "@/Components/Dashboard/Profile/FamilyMemberForm";
import { useGetHouseholdDetailsQuery } from "@/redux/features/profile/profileApi";

const HouseholdMemberFormPage = () => {
  const { memberId } = useParams<{ memberId: string }>();

  const { data, isFetching } = useGetHouseholdDetailsQuery(memberId ?? "", {
    skip: !memberId,
    refetchOnMountOrArgChange: true,
  });
  const member = data?.data;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink
        to="/admin/profile/household"
        label="Back to Household Overview"
      />
      {memberId && (isFetching || !member) ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : (
        <FamilyMemberForm key={member?.id ?? "new"} member={member} />
      )}
    </PageWraper>
  );
};

export default HouseholdMemberFormPage;
