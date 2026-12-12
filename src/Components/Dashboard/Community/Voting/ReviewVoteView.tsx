import { CheckCircle2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IElectionBallotData } from "@/types";
import { TBallotSelections } from "./ElectionBallotView";
import { formatElectionDate } from "./electionUtils";

interface ReviewVoteViewProps {
  ballot: IElectionBallotData;
  selections: TBallotSelections;
  lotLabel: string;
  communityName?: string;
  isSubmitting: boolean;
  onEdit: () => void;
  onConfirm: () => void;
}

const ReviewVoteView = ({
  ballot,
  selections,
  lotLabel,
  communityName,
  isSubmitting,
  onEdit,
  onConfirm,
}: ReviewVoteViewProps) => {
  const { election } = ballot;
  const choices = ballot.ballot_positions
    .filter((position) => selections[position.id]?.length)
    .map((position) => ({
      positionId: position.id,
      positionName: position.title,
      candidateNames: position.candidates
        .filter((candidate) => selections[position.id].includes(candidate.id))
        .map((candidate) => candidate.name)
        .join(", "),
    }));

  return (
    <ReuseCard className="max-w-4xl p-5 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-black">
        Review Vote
      </h2>
      <p className="mt-1 text-sm text-black">
        Please review your selections before confirming your vote. You can go
        back to make changes.
      </p>

      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
        <p className="text-sm font-semibold text-black">{election.title}</p>
        <p className="text-sm text-black">
          {[communityName, `Voting Ends: ${formatElectionDate(election.voting_ends_at)}`]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <h3 className="text-xs font-bold uppercase tracking-wide text-black">
          Your Selected Choices
        </h3>
        <button
          type="button"
          onClick={onEdit}
          className="cursor-pointer text-sm font-medium text-[#155dfc] hover:underline"
        >
          Edit
        </button>
      </div>

      <div className="mt-3 space-y-3">
        {choices.map((choice) => (
          <div
            key={choice.positionId}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm capitalize text-black">
                Position: {choice.positionName}
              </p>
              <p className="text-sm font-semibold text-black">
                {choice.candidateNames}
              </p>
            </div>
            <CheckCircle2 className="size-5 shrink-0 text-[#009966]" />
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-[#1c398e]">
        Household Vote Confirmation: You are the designated voter for{" "}
        {lotLabel}. This will record one official vote for your household.
      </div>

      <Button
        type="button"
        onClick={onConfirm}
        disabled={isSubmitting}
        className="mt-5 h-11 w-full rounded-md bg-[#155dfc] text-sm font-semibold text-white hover:bg-[#0f4fe0]"
      >
        Confirm Vote
      </Button>
    </ReuseCard>
  );
};

export default ReviewVoteView;
