import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import FamilyMemberForm from "@/Components/Dashboard/Profile/FamilyMemberForm";
import { getDummyFamilyMember } from "@/Components/Dashboard/Profile/profileDummyData";
// import { useGetFamilyMemberDetailsQuery } from "@/redux/features/profile/profileApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const HouseholdMemberFormPage = () => {
  const { memberId } = useParams<{ memberId: string }>();

  // TODO: wire to useGetFamilyMemberDetailsQuery once the endpoint exists.
  // const { data, isFetching } = useGetFamilyMemberDetailsQuery(memberId ?? "", {
  //   skip: !memberId,
  //   refetchOnMountOrArgChange: true,
  // });
  // if (memberId && (isFetching || !data?.data)) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const member = data?.data;
  const member = getDummyFamilyMember(memberId);

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink
        to="/admin/profile/household"
        label="Back to Household Overview"
      />
      <FamilyMemberForm key={member?._id ?? "new"} member={member} />
    </PageWraper>
  );
};

export default HouseholdMemberFormPage;
