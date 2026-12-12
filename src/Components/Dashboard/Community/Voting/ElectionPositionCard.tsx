import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IElectionBallotPosition } from "@/types";
import CandidateCard from "./CandidateCard";

interface ElectionPositionCardProps {
  position: IElectionBallotPosition;
  picked?: number[];
  onToggle?: (candidateId: number) => void;
}

const ElectionPositionCard = ({
  position,
  picked = [],
  onToggle,
}: ElectionPositionCardProps) => {
  const multiple = position.max_selections > 1;

  return (
    <ReuseCard className="p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xs font-bold uppercase tracking-wide text-[#155dfc]">
          Position: {position.title}
        </h3>
        {multiple && (
          <span className="shrink-0 text-xs text-black">
            Select up to {position.max_selections}
          </span>
        )}
      </div>
      {position.description && (
        <p className="mt-1 text-sm text-black">{position.description}</p>
      )}

      {position.candidates.length === 0 ? (
        <p className="mt-4 text-sm text-secondbase-color">
          No approved candidates for this position yet.
        </p>
      ) : (
        <div
          role={onToggle ? (multiple ? "group" : "radiogroup") : undefined}
          aria-label={position.title}
          className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2"
        >
          {position.candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              multiple={multiple}
              selected={picked.includes(candidate.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </ReuseCard>
  );
};

export default ElectionPositionCard;
