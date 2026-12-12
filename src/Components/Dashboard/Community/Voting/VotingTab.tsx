import { useState } from "react";
import { toast } from "sonner";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import {
  useCastElectionVoteMutation,
  useGetElectionDetailsQuery,
} from "@/redux/features/election/electionApi";
import { formatReceiptDateTime } from "@/utils/dateFormet";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import CommunityBackButton from "../shared/CommunityBackButton";
import ElectionListView from "./ElectionListView";
import ElectionDetailView from "./ElectionDetailView";
import ElectionBallotView, { TBallotSelections } from "./ElectionBallotView";
import ReviewVoteView from "./ReviewVoteView";
import VoteConfirmedView from "./VoteConfirmedView";
import ElectionResultsView from "./ElectionResultsView";
import NominationModal from "./NominationModal";
import { getElectionStatus } from "./electionUtils";

export type TVotingScreen =
  | "details"
  | "ballot"
  | "review"
  | "confirmed"
  | "results";

interface VotingTabProps {
  initialElectionId?: number;
  initialScreen?: TVotingScreen;
  onBackToHub: () => void;
}

const VotingTab = ({
  initialElectionId,
  initialScreen = "details",
  onBackToHub,
}: VotingTabProps) => {
  const [electionId, setElectionId] = useState(initialElectionId);
  const [screen, setScreen] = useState<TVotingScreen>(initialScreen);
  const [selections, setSelections] = useState<TBallotSelections>({});
  const [nominationOpen, setNominationOpen] = useState(false);
  const [votedAt, setVotedAt] = useState("");

  const { data: meData } = useGetMeQuery();
  const { data, isFetching } = useGetElectionDetailsQuery(electionId ?? 0, {
    skip: !electionId || screen === "results",
    refetchOnMountOrArgChange: true,
  });
  const [castVote, { isLoading: isVoting }] = useCastElectionVoteMutation();

  const me = meData?.data;
  const lotLabel = me?.resident?.lot_number
    ? `Lot ${me.resident.lot_number}`
    : "your lot";
  const communityName = me?.resident?.community?.name;
  const ballot = data?.data;

  const openElection = (id: number) => {
    setElectionId(id);
    setScreen("details");
    setSelections({});
  };

  const backToList = () => {
    setElectionId(undefined);
    setScreen("details");
  };

  const handleToggle = (positionId: number, candidateId: number, max: number) =>
    setSelections((prev) => {
      const current = prev[positionId] ?? [];
      if (max <= 1) return { ...prev, [positionId]: [candidateId] };
      if (current.includes(candidateId)) {
        return { ...prev, [positionId]: current.filter((id) => id !== candidateId) };
      }
      if (current.length >= max) {
        toast.info(`You can select up to ${max} candidates for this position.`);
        return prev;
      }
      return { ...prev, [positionId]: [...current, candidateId] };
    });

  const handleConfirmVote = async () => {
    if (!ballot || !electionId) return;
    const formData = new FormData();
    ballot.ballot_positions
      .filter((position) => selections[position.id]?.length)
      .forEach((position, index) => {
        formData.append(`choices[${index}][position_id]`, String(position.id));
        selections[position.id].forEach((candidateId, candidateIndex) =>
          formData.append(
            `choices[${index}][candidate_ids][${candidateIndex}]`,
            String(candidateId)
          )
        );
      });

    const res = await tryCatchWrapper(
      castVote,
      { params: { id: electionId }, body: formData },
      { toastLoadingMessage: "Recording your ballot..." }
    );
    if (!res?.success) return;
    setVotedAt(formatReceiptDateTime(new Date()));
    setScreen("confirmed");
  };

  if (!electionId) {
    return <ElectionListView onOpen={openElection} />;
  }

  if (screen === "results") {
    return (
      <ElectionResultsView
        electionId={electionId}
        onBack={() => setScreen("details")}
      />
    );
  }

  if (!ballot) {
    return (
      <div className="max-w-4xl space-y-4">
        <CommunityBackButton label="Back to Elections" onClick={backToList} />
        {isFetching ? (
          <div className="flex justify-center py-20">
            <SpinLoader />
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-secondbase-color">
            Election not found.
          </div>
        )}
      </div>
    );
  }

  if (screen === "confirmed") {
    const voterName = [me?.first_name, me?.last_name].filter(Boolean).join(" ");
    return (
      <VoteConfirmedView
        electionTitle={ballot.election.title}
        votedAt={votedAt}
        voterLabel={voterName ? `${voterName} (${lotLabel})` : lotLabel}
        communityName={communityName}
        onBackToElections={backToList}
        onBackToHub={onBackToHub}
      />
    );
  }

  const canVote =
    getElectionStatus(ballot.election.status) === "voting_open" &&
    !ballot.has_household_voted;

  if (canVote && screen === "ballot") {
    return (
      <ElectionBallotView
        ballot={ballot}
        lotLabel={lotLabel}
        selections={selections}
        onToggle={handleToggle}
        onBack={() => setScreen("details")}
        onReview={() => setScreen("review")}
      />
    );
  }

  if (canVote && screen === "review") {
    return (
      <ReviewVoteView
        ballot={ballot}
        selections={selections}
        lotLabel={lotLabel}
        communityName={communityName}
        isSubmitting={isVoting}
        onEdit={() => setScreen("ballot")}
        onConfirm={handleConfirmVote}
      />
    );
  }

  return (
    <>
      <ElectionDetailView
        ballot={ballot}
        lotLabel={lotLabel}
        onBack={backToList}
        onOpenBallot={() => setScreen("ballot")}
        onViewResults={() => setScreen("results")}
        onApplyNomination={() => setNominationOpen(true)}
      />
      <NominationModal
        open={nominationOpen}
        onOpenChange={setNominationOpen}
        electionId={electionId}
        positions={ballot.ballot_positions}
      />
    </>
  );
};

export default VotingTab;
