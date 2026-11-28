import { useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { IPaymentCard } from "@/types";
import SavedCardItem from "./SavedCardItem";
// import {
//   useRemovePaymentCardMutation,
//   useSetDefaultPaymentCardMutation,
// } from "@/redux/features/dues/duesApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface SavedCardsSectionProps {
  cards: IPaymentCard[];
}

const SavedCardsSection = ({ cards }: SavedCardsSectionProps) => {
  const [cardToRemove, setCardToRemove] = useState<IPaymentCard | null>(null);

  // TODO: wire to useSetDefaultPaymentCardMutation and useRemovePaymentCardMutation once the endpoints exist.
  // const [setDefaultCard] = useSetDefaultPaymentCardMutation();
  // const [removeCard] = useRemovePaymentCardMutation();

  const handleSetDefault = async (_card: IPaymentCard) => {
    // await tryCatchWrapper(
    //   setDefaultCard,
    //   { params: { id: _card._id } },
    //   { toastLoadingMessage: "Updating default card..." }
    // );
  };

  const handleRemove = async (_card: IPaymentCard) => {
    // const res = await tryCatchWrapper(
    //   removeCard,
    //   { params: { id: _card._id } },
    //   { toastLoadingMessage: "Removing card..." }
    // );
    // if (res?.success) {
    //   setCardToRemove(null);
    // }
    setCardToRemove(null);
  };

  return (
    <section className="mt-6">
      <div className="flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between">
        <div>
          <h3 className="text-base font-semibold text-black">
            Saved Cards &amp; Payment Methods
          </h3>
          <p className="text-sm text-black">
            Manage cards used for dues &amp; AutoPays
          </p>
        </div>
        <Button
          asChild
          className="h-9 rounded-md bg-[#0d5bff] px-4 text-sm font-semibold text-white hover:bg-[#0a4ad6]"
        >
          <Link to="/admin/dues/cards/add" state={{ from: "/admin/dues/autopay" }}>
            <Plus className="size-4" />
            <span>Add Card</span>
          </Link>
        </Button>
      </div>

      <div className="mt-4 space-y-3">
        {cards.map((card) => (
          <SavedCardItem
            key={card._id}
            card={card}
            onSetDefault={handleSetDefault}
            onRemove={setCardToRemove}
          />
        ))}
      </div>

      <ConfirmModal<IPaymentCard>
        open={cardToRemove !== null}
        onCancel={() => setCardToRemove(null)}
        currentRecord={cardToRemove}
        onConfirm={handleRemove}
        title="Remove Payment Card"
        description="Are you sure you want to remove this card? It will no longer be used for manual payments or automated dues settlement."
        confirmText="Remove Card"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        tone="light"
      />
    </section>
  );
};

export default SavedCardsSection;
