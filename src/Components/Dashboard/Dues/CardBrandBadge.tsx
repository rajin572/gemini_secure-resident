import { PaymentCardBrand } from "@/types";

interface CardBrandBadgeProps {
  brand: PaymentCardBrand;
}

const BRAND_LABEL: Record<PaymentCardBrand, string> = {
  VISA: "VISA",
  MASTERCARD: "Mastercard",
};

const CardBrandBadge = ({ brand }: CardBrandBadgeProps) => {
  return (
    <span className="inline-flex h-7 shrink-0 items-center rounded-md bg-[#0f172b] px-2.5 font-mono text-[11px] font-bold tracking-wide text-white">
      {BRAND_LABEL[brand]}
    </span>
  );
};

export default CardBrandBadge;
