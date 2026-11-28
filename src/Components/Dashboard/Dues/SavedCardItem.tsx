import { Trash2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { cn } from "@/lib/utils";
import { IPaymentCard } from "@/types";
import CardBrandBadge from "./CardBrandBadge";
import { formatCardMask } from "./duesUtils";

interface SavedCardItemProps {
  card: IPaymentCard;
  onSetDefault: (card: IPaymentCard) => void;
  onRemove: (card: IPaymentCard) => void;
}

const SavedCardItem = ({ card, onSetDefault, onRemove }: SavedCardItemProps) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border px-4 py-4 min-[480px]:flex-row min-[480px]:items-center",
        card.isDefault
          ? "border-[#155dfc] bg-blue-50/50"
          : "border-slate-200 bg-white"
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <CardBrandBadge brand={card.brand} />
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-2 text-sm font-semibold text-black">
            <span>{card.nickname}</span>
            {card.isDefault && (
              <span className="text-[11px] font-semibold text-[#155dfc]">
                Default
              </span>
            )}
          </p>
          <p className="font-mono text-xs text-black">
            {formatCardMask(card)}
          </p>
          <p className="text-xs text-black">
            {`${card.bankName} · ${card.cardholderName}`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end min-[480px]:self-auto">
        {!card.isDefault && (
          <Button
            type="button"
            variant="outline"
            onClick={() => onSetDefault(card)}
            className="h-9 rounded-md border-slate-200 bg-white px-4 text-sm font-medium text-black shadow-none hover:bg-slate-50 hover:text-black"
          >
            Set Default
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={`Remove ${card.nickname}`}
          onClick={() => onRemove(card)}
          className="size-9 rounded-md border-red-200 bg-red-50 text-red-600 shadow-none hover:bg-red-100 hover:text-red-600"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    </div>
  );
};

export default SavedCardItem;
