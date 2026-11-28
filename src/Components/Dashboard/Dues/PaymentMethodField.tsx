import { Plus } from "lucide-react";
import { Control } from "react-hook-form";
import { Link } from "react-router-dom";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { cn } from "@/lib/utils";
import { PayDuesFormValues } from "@/schemas/payDues";
import { IPaymentCard } from "@/types";
import CardBrandBadge from "./CardBrandBadge";
import { formatCardMask } from "./duesUtils";

interface PaymentMethodFieldProps {
  control: Control<PayDuesFormValues>;
  cards: IPaymentCard[];
}

const PaymentMethodField = ({ control, cards }: PaymentMethodFieldProps) => {
  return (
    <FormBase control={control} name="cardId">
      {({ value, onChange }) => (
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-black">
              Select Payment Method
            </p>
            <Link
              to="/admin/dues/cards/add"
              state={{ from: "/admin/dues/pay" }}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#155dfc] hover:underline"
            >
              <Plus className="size-3.5" />
              <span>Add Card</span>
            </Link>
          </div>

          <div
            role="radiogroup"
            aria-label="Payment method"
            className="mt-3 space-y-3"
          >
            {cards.map((card) => {
              const isActive = value === card._id;
              return (
                <button
                  key={card._id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => onChange(card._id)}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors",
                    isActive
                      ? "border-[#155dfc] bg-blue-50/60"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  )}
                >
                  <CardBrandBadge brand={card.brand} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-black">
                      {card.nickname}
                    </span>
                    <span className="block font-mono text-xs text-black">
                      {formatCardMask(card)}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                      isActive ? "border-[#155dfc]" : "border-slate-300"
                    )}
                  >
                    {isActive && (
                      <span className="size-2.5 rounded-full bg-[#155dfc]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </FormBase>
  );
};

export default PaymentMethodField;
