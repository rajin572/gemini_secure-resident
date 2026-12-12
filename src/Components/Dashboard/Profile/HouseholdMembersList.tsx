import { useState } from "react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { IResidentHouseholdMember } from "@/types";
import { useDeleteHouseholdMutation } from "@/redux/features/profile/profileApi";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import PersonListCard, { IPersonRow } from "./PersonListCard";
import { getUploadedImageUrl } from "./profileUtils";

interface HouseholdMembersListProps {
  members: IResidentHouseholdMember[];
  isFetching: boolean;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
}

const HouseholdMembersList = ({
  members,
  ...listProps
}: HouseholdMembersListProps) => {
  const [memberToDelete, setMemberToDelete] = useState<IPersonRow | null>(null);
  const [deleteMember] = useDeleteHouseholdMutation();

  const rows: IPersonRow[] = members.map((member) => ({
    id: member.id,
    name: `${member.user.first_name} ${member.user.last_name}`,
    relation: member.household_type,
    phone: member.user.phone ?? "",
    avatarUrl: getUploadedImageUrl(member.user.avatar),
  }));

  const handleDelete = async (member: IPersonRow) => {
    const res = await tryCatchWrapper(
      deleteMember,
      { params: { id: member.id } },
      { toastLoadingMessage: "Removing member..." },
    );
    if (res?.success) {
      setMemberToDelete(null);
    }
  };

  return (
    <>
      <PersonListCard
        {...listProps}
        data={rows}
        emptyText="No household members added yet."
        getEditPath={(member) => `/admin/profile/household/${member.id}/edit`}
        onDelete={setMemberToDelete}
      />
      <ConfirmModal<IPersonRow>
        open={memberToDelete !== null}
        onCancel={() => setMemberToDelete(null)}
        currentRecord={memberToDelete}
        onConfirm={handleDelete}
        title="Remove Household Member"
        description={`Are you sure you want to remove ${memberToDelete?.name ?? "this member"} from your household?`}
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
