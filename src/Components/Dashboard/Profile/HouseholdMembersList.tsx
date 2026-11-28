import { useState } from "react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { IFamilyMember } from "@/types";
import PersonListCard from "./PersonListCard";
// import { useDeleteFamilyMemberMutation } from "@/redux/features/profile/profileApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface HouseholdMembersListProps {
  members: IFamilyMember[];
  isFetching: boolean;
}

const HouseholdMembersList = ({
  members,
  isFetching,
}: HouseholdMembersListProps) => {
  const [memberToDelete, setMemberToDelete] = useState<IFamilyMember | null>(null);

  // TODO: wire to useDeleteFamilyMemberMutation once the endpoint exists.
  // const [deleteMember] = useDeleteFamilyMemberMutation();

  const handleDelete = async (_member: IFamilyMember) => {
    // const res = await tryCatchWrapper(
    //   deleteMember,
    //   { params: { id: _member._id } },
    //   { toastLoadingMessage: "Removing member..." }
    // );
    // if (res?.success) {
    //   setMemberToDelete(null);
    // }
    setMemberToDelete(null);
  };

  return (
    <>
      <PersonListCard
        data={members}
        isFetching={isFetching}
        getEditPath={(member) => `/admin/profile/household/${member._id}/edit`}
        onDelete={setMemberToDelete}
      />
      <ConfirmModal<IFamilyMember>
        open={memberToDelete !== null}
        onCancel={() => setMemberToDelete(null)}
        currentRecord={memberToDelete}
        onConfirm={handleDelete}
        title="Remove Household Member"
        description={`Are you sure you want to remove ${memberToDelete?.firstName ?? "this member"} from your household?`}
        confirmText="Remove"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        tone="light"
      />
    </>
  );
};

export default HouseholdMembersList;
