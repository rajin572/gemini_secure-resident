import { CheckCircle2, Circle } from "lucide-react";
import { IElectionCandidate } from "@/types";
import { cn } from "@/lib/utils";

interface CandidateCardProps {
  candidate: IElectionCandidate;
  selected: boolean;
  onSelect: (candidateId: string) => void;
}

const CandidateCard = ({ candidate, selected, onSelect }: CandidateCardProps) => {
  const Indicator = selected ? CheckCircle2 : Circle;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(candidate._id)}
      className={cn(
        "cursor-pointer rounded-xl border p-4 text-left transition-colors",
        selected
          ? "border-[#155dfc] bg-blue-50/60"
          : "border-slate-200 bg-white hover:bg-slate-50"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-black">{candidate.name}</p>
          <p className="text-xs text-black">{candidate.lotAddress}</p>
        </div>
        <Indicator
          className={cn(
            "size-5 shrink-0",
            selected ? "text-[#155dfc]" : "text-slate-300"
          )}
        />
      </div>

      <ul className="mt-3 list-inside list-disc space-y-0.5 text-xs text-black">
        {candidate.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <p className="mt-3 text-xs italic leading-relaxed text-black">
        {candidate.bioQuote}
      </p>
    </button>
  );
};

export default CandidateCard;
