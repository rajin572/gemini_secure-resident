import { CheckCircle2, Circle, Square, SquareCheck } from "lucide-react";
import { IElectionCandidate } from "@/types";
import { cn } from "@/lib/utils";

interface CandidateCardProps {
  candidate: IElectionCandidate;
  selected?: boolean;
  multiple?: boolean;
  onToggle?: (candidateId: number) => void;
}

const CandidateCard = ({
  candidate,
  selected = false,
  multiple = false,
  onToggle,
}: CandidateCardProps) => {
  const selectable = !!onToggle;
  const Indicator = multiple
    ? selected
      ? SquareCheck
      : Square
    : selected
      ? CheckCircle2
      : Circle;

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-black">{candidate.name}</p>
          {candidate.lot_info && (
            <p className="text-xs text-black">Lot {candidate.lot_info}</p>
          )}
        </div>
        {selectable && (
          <Indicator
            className={cn(
              "size-5 shrink-0",
              selected ? "text-[#155dfc]" : "text-slate-300"
            )}
          />
        )}
      </div>

      {!!candidate.manifesto_points?.length && (
        <ul className="mt-3 space-y-0.5 text-xs text-black">
          {candidate.manifesto_points.map((point, index) => (
            <li key={`${point}-${index}`}>• {point}</li>
          ))}
        </ul>
      )}

      {candidate.bio && (
        <p className="mt-3 text-xs italic leading-relaxed text-black">
          “{candidate.bio}”
        </p>
      )}
    </>
  );

  if (!selectable) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      role={multiple ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={() => onToggle(candidate.id)}
      className={cn(
        "cursor-pointer rounded-xl border p-4 text-left transition-colors",
        selected
          ? "border-[#155dfc] bg-blue-50/60"
          : "border-slate-200 bg-white hover:bg-slate-50"
      )}
    >
      {content}
    </button>
  );
};

export default CandidateCard;
