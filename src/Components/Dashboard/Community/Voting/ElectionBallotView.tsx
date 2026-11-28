import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IElectionSummary } from "@/types";
import CommunityBackButton from "../shared/CommunityBackButton";
import CandidateCard from "./CandidateCard";

interface ElectionBallotViewProps {
  election: IElectionSummary;
  selections: Record<string, string>;
  onSelect: (positionId: string, candidateId: string) => void;
  onBack: () => void;
  onReview: () => void;
}

const ElectionBallotView = ({
  election,
  selections,
  onSelect,
  onBack,
  onReview,
}: ElectionBallotViewProps) => {
  const total = election.positions.length;
  const selectedCount = election.positions.filter(
    (position) => selections[position._id]
  ).length;

  return (
    <div className="max-w-5xl space-y-4">
      <div className="flex items-center justify-between gap-3">
        <CommunityBackButton label="Back to Election Details" onClick={onBack} />
        <span className="font-mono text-xs font-bold text-[#155dfc]">
          {selectedCount} of {total} selected
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#101828] px-4 py-3 text-xs text-white">
        <span>1 Vote Per Household Lot · Ballots are anonymous</span>
        <span className="shrink-0 font-mono font-bold">Lot 125</span>
      </div>

      {election.positions.map((position) => (
        <ReuseCard key={position._id} className="p-5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-[#155dfc]">
            {position.title}
          </h3>
          <p className="mt-1 text-sm text-black">{position.description}</p>

          <div
            role="radiogroup"
            aria-label={position.title}
            className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2"
          >
            {position.candidates.map((candidate) => (
              <CandidateCard
                key={candidate._id}
                candidate={candidate}
                selected={selections[position._id] === candidate._id}
                onSelect={(candidateId) => onSelect(position._id, candidateId)}
              />
            ))}
          </div>
        </ReuseCard>
      ))}

      <Button
        type="button"
        onClick={onReview}
        disabled={selectedCount < total}
        className="h-11 w-full rounded-md bg-[#155dfc] text-sm font-semibold text-white hover:bg-[#0f4fe0]"
      >
        Review Household Ballot
      </Button>
    </div>
  );
};

export default ElectionBallotView;
