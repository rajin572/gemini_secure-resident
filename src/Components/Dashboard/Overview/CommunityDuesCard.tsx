import { ChevronRight, Wallet } from "lucide-react";
import { Link } from "react-router-dom";

interface CommunityDuesCardProps {
  currency: string;
  amount: string;
  dueDateLabel: string;
}

const CommunityDuesCard = ({
  currency,
  amount,
  dueDateLabel,
}: CommunityDuesCardProps) => {
  return (
    <div className="rounded-2xl border border-red-100 bg-[#fff4f4] p-5 flex flex-col justify-between gap-5 shadow-2xs">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#ef2b2d] text-white shadow-xs">
              <Wallet className="size-5" />
            </div>
            <span className="text-sm font-semibold text-black">
              Community Dues
            </span>
          </div>
          <Link
            to="/admin/dues"
            aria-label="Go to Community Dues"
            className="text-black hover:text-black transition-colors"
          >
            <ChevronRight className="size-4" />
          </Link>
        </div>

        <div>
          <p className="text-2xl sm:text-[32px] sm:leading-10 font-bold tracking-tight text-black font-mono">
            {currency} {amount}
          </p>
          <p className="text-sm text-black mt-1">{dueDateLabel}</p>
        </div>
      </div>

      <Link
        to="/admin/dues"
        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#ef2b2d] hover:bg-[#d92022] text-sm font-semibold text-white transition-colors"
      >
        <span>Pay Dues</span>
        <ChevronRight className="size-4" />
      </Link>
    </div>
  );
};

export default CommunityDuesCard;
