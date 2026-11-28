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
    <div className="rounded-2xl border border-red-200/80 bg-[#fff5f5] p-5 flex flex-col justify-between gap-4 shadow-2xs">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-[#eb2222] text-white shadow-xs">
              <Wallet className="size-4" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-black">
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
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0b172a] font-mono">
            {currency} {amount}
          </p>
          <p className="text-xs text-black mt-1">{dueDateLabel}</p>
        </div>
      </div>

      <Link
        to="/admin/dues"
        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#e52828] hover:bg-[#cc1d1d] text-xs sm:text-sm font-semibold text-white transition-colors"
      >
        <span>Pay Dues</span>
        <ChevronRight className="size-4" />
      </Link>
    </div>
  );
};

export default CommunityDuesCard;
