import { useState } from "react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { IEmergencyContact } from "@/types";
import PersonListCard from "./PersonListCard";
// import { useDeleteEmergencyContactMutation } from "@/redux/features/profile/profileApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface EmergencyContactsListProps {
  contacts: IEmergencyContact[];
  isFetching: boolean;
}

const EmergencyContactsList = ({
  contacts,
  isFetching,
}: EmergencyContactsListProps) => {
  const [contactToDelete, setContactToDelete] = useState<IEmergencyContact | null>(null);

  // TODO: wire to useDeleteEmergencyContactMutation once the endpoint exists.
  // const [deleteContact] = useDeleteEmergencyContactMutation();

  const handleDelete = async (_contact: IEmergencyContact) => {
    // const res = await tryCatchWrapper(
    //   deleteContact,
    //   { params: { id: _contact._id } },
    //   { toastLoadingMessage: "Removing contact..." }
    // );
    // if (res?.success) {
    //   setContactToDelete(null);
    // }
    setContactToDelete(null);
  };

  return (
    <>
      <PersonListCard
        data={contacts}
        isFetching={isFetching}
        getEditPath={(contact) =>
          `/admin/profile/emergency-contacts/${contact._id}/edit`
        }
        onDelete={setContactToDelete}
      />
      <ConfirmModal<IEmergencyContact>
        open={contactToDelete !== null}
        onCancel={() => setContactToDelete(null)}
        currentRecord={contactToDelete}
        onConfirm={handleDelete}
        title="Remove Emergency Contact"
        description={`Are you sure you want to remove ${contactToDelete?.firstName ?? "this contact"}? They will no longer be notified in an emergency.`}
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
