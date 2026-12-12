import { useState } from "react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { IEmergencyContact } from "@/types";
import { useDeleteEmergencyContactMutation } from "@/redux/features/profile/profileApi";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import PersonListCard, { IPersonRow } from "./PersonListCard";
import { getUploadedImageUrl } from "./profileUtils";

interface EmergencyContactsListProps {
  contacts: IEmergencyContact[];
  isFetching: boolean;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
}

const EmergencyContactsList = ({
  contacts,
  ...listProps
}: EmergencyContactsListProps) => {
  const [contactToDelete, setContactToDelete] = useState<IPersonRow | null>(null);
  const [deleteContact] = useDeleteEmergencyContactMutation();

  const rows: IPersonRow[] = contacts.map((contact) => ({
    id: contact.id,
    name: [contact.first_name, contact.last_name].filter(Boolean).join(" "),
    relation: contact.relationship,
    phone: contact.phone_number,
    avatarUrl: getUploadedImageUrl(contact.avatar),
  }));

  const handleDelete = async (contact: IPersonRow) => {
    const res = await tryCatchWrapper(
      deleteContact,
      { params: { id: contact.id } },
      { toastLoadingMessage: "Removing contact..." },
    );
    if (res?.success) {
      setContactToDelete(null);
    }
  };

  return (
    <>
      <PersonListCard
        {...listProps}
        data={rows}
        emptyText="No emergency contacts added yet."
        getEditPath={(contact) =>
          `/admin/profile/emergency-contacts/${contact.id}/edit`
        }
        onDelete={setContactToDelete}
      />
      <ConfirmModal<IPersonRow>
        open={contactToDelete !== null}
        onCancel={() => setContactToDelete(null)}
        currentRecord={contactToDelete}
        onConfirm={handleDelete}
        title="Remove Emergency Contact"
        description={`Are you sure you want to remove ${contactToDelete?.name ?? "this contact"}? They will no longer be notified in an emergency.`}
        confirmText="Remove"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        tone="light"
      />
    </>
  );
};

export default EmergencyContactsList;
