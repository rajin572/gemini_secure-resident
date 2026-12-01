import { ChevronRight, HelpCircle } from "lucide-react";
import { usePanicAlert } from "@/context/PanicAlertContext";

interface EmergencyHelpCardProps {
  headline: string;
  subtitle: string;
}

const EmergencyHelpCard = ({ headline, subtitle }: EmergencyHelpCardProps) => {
  const { openPanicModal } = usePanicAlert();

  return (
    <div className="rounded-2xl border border-amber-100 bg-[#fff9ed] p-5 flex flex-col justify-between gap-5 shadow-2xs">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#f4b43e] text-white shadow-xs">
              <HelpCircle className="size-5" />
            </div>
            <span className="text-sm font-semibold text-black">
              Emergency &amp; Help
            </span>
          </div>
          <button
            type="button"
            onClick={openPanicModal}
            aria-label="Open emergency support"
            className="text-black hover:text-black transition-colors cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div>
          <p className="text-2xl sm:text-[32px] sm:leading-10 font-bold tracking-tight text-black">
            {headline}
          </p>
          <p className="text-sm text-black mt-1">{subtitle}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={openPanicModal}
        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#f4b43e] hover:bg-[#e2a129] text-sm font-semibold text-white transition-colors cursor-pointer"
      >
        <span>Take Help</span>
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
};

export default EmergencyHelpCard;
