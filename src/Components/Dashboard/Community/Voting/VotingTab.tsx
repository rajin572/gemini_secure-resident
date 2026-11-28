import { useState } from "react";
import { IElectionSummary } from "@/types";
import ElectionDetailView from "./ElectionDetailView";
import ElectionBallotView from "./ElectionBallotView";
import ReviewVoteView from "./ReviewVoteView";
import VoteConfirmedView from "./VoteConfirmedView";
import ElectionResultsView from "./ElectionResultsView";
// import { useCastElectionBallotMutation } from "@/redux/features/community/communityApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

export type TVotingScreen =
  | "details"
  | "ballot"
  | "review"
  | "confirmed"
  | "results";

interface VotingTabProps {
  election: IElectionSummary;
  initialScreen?: TVotingScreen;
  onBackToHub: () => void;
}

const VotingTab = ({
  election,
  initialScreen = "details",
  onBackToHub,
}: VotingTabProps) => {
  const [screen, setScreen] = useState<TVotingScreen>(initialScreen);
  const [selections, setSelections] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      election.positions.map((position) => [
        position._id,
        position.candidates[0]._id,
      ])
    )
  );

  // TODO: wire to useCastElectionBallotMutation once the endpoint exists.
  // const [castBallot] = useCastElectionBallotMutation();

  const handleConfirmVote = async () => {
    // const res = await tryCatchWrapper(
    //   castBallot,
    //   { body: { electionId: election._id, selections } },
    //   { toastLoadingMessage: "Recording your ballot..." }
    // );
    // if (!res?.success) return;
    setScreen("confirmed");
  };

  if (screen === "ballot") {
    return (
      <ElectionBallotView
        election={election}
        selections={selections}
        onSelect={(positionId, candidateId) =>
          setSelections((prev) => ({ ...prev, [positionId]: candidateId }))
        }
        onBack={() => setScreen("details")}
        onReview={() => setScreen("review")}
      />
    );
  }

  if (screen === "review") {
    return (
      <ReviewVoteView
        election={election}
        selections={selections}
        onEdit={() => setScreen("ballot")}
        onConfirm={handleConfirmVote}
      />
    );
  }

  if (screen === "confirmed") {
    return (
      <VoteConfirmedView
        election={election}
        onViewResults={() => setScreen("results")}
        onBackToHub={onBackToHub}
      />
    );
  }

  if (screen === "results") {
    return (
      <ElectionResultsView
        election={election}
        onBackToDetails={() => setScreen("details")}
      />
    );
  }

  return (
    <ElectionDetailView
      election={election}
      onOpenBallot={() => setScreen("ballot")}
      onViewResults={() => setScreen("results")}
    />
  );
};

export default VotingTab;
