import { Button } from "@/Components/ui/button";
import { IElectionBallotData } from "@/types";
import CommunityBackButton from "../shared/CommunityBackButton";
import ElectionPositionCard from "./ElectionPositionCard";

export type TBallotSelections = Record<number, number[]>;

interface ElectionBallotViewProps {
  ballot: IElectionBallotData;
  lotLabel: string;
  selections: TBallotSelections;
  onToggle: (positionId: number, candidateId: number, max: number) => void;
  onBack: () => void;
  onReview: () => void;
}

const ElectionBallotView = ({
  ballot,
  lotLabel,
  selections,
  onToggle,
  onBack,
  onReview,
}: ElectionBallotViewProps) => {
  const votable = ballot.ballot_positions.filter(
    (position) => position.candidates.length > 0
  );
  const selectedCount = votable.filter(
    (position) => selections[position.id]?.length
  ).length;

  return (
    <div className="max-w-5xl space-y-4">
      <div className="flex items-center justify-between gap-3">
        <CommunityBackButton label="Back to Election Details" onClick={onBack} />
        <span className="font-mono text-xs font-bold text-[#155dfc]">
          {selectedCount} of {votable.length} selected
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#101828] px-4 py-3 text-xs text-white">
        <span>1 Vote Per Household Lot · Ballots are anonymous</span>
        <span className="shrink-0 font-mono font-bold">{lotLabel}</span>
      </div>

      {ballot.ballot_positions.map((position) => (
        <ElectionPositionCard
          key={position.id}
          position={position}
          picked={selections[position.id]}
          onToggle={(candidateId) =>
            onToggle(position.id, candidateId, position.max_selections)
          }
        />
      ))}

      <Button
        type="button"
        onClick={onReview}
        disabled={votable.length === 0 || selectedCount < votable.length}
        className="h-11 w-full rounded-md bg-[#155dfc] text-sm font-semibold text-white hover:bg-[#0f4fe0]"
      >
        Review Household Ballot
      </Button>
    </div>
  );
};

export default ElectionBallotView;
