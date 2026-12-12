import { CheckCircle2 } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IElectionBallotData } from "@/types";
import CommunityBackButton from "../shared/CommunityBackButton";
import CommunityNavyHeader from "../shared/CommunityNavyHeader";
import CommunitySectionLabel from "../shared/CommunitySectionLabel";
import ElectionPositionCard from "./ElectionPositionCard";
import {
  canViewElectionResults,
  formatElectionDate,
  formatVotingPeriod,
  getElectionStatus,
  getElectionStatusMeta,
  getElectionTimingNote,
} from "./electionUtils";

interface ElectionDetailViewProps {
  ballot: IElectionBallotData;
  lotLabel: string;
  onBack: () => void;
  onOpenBallot: () => void;
  onViewResults: () => void;
  onApplyNomination: () => void;
}

const primaryClass =
  "h-10 rounded-md bg-[#155dfc] px-5 text-sm font-semibold text-white hover:bg-[#0f4fe0]";

const ElectionDetailView = ({
  ballot,
  lotLabel,
  onBack,
  onOpenBallot,
  onViewResults,
  onApplyNomination,
}: ElectionDetailViewProps) => {
  const { election, ballot_positions: positions } = ballot;
  const status = getElectionStatus(election.status);
  const statusMeta = getElectionStatusMeta(election.status);
  const candidatesCount = positions.reduce(
    (sum, position) => sum + position.candidates.length,
    0
  );
  const showResults = canViewElectionResults(
    election.status,
    election.is_result_published
  );

  const infoTiles = [
    {
      label: "Voting Period",
      value: formatVotingPeriod(election.voting_starts_at, election.voting_ends_at),
      note: getElectionTimingNote(
        election.status,
        election.voting_starts_at,
        election.voting_ends_at
      ),
      noteClassName: statusMeta.textClassName,
    },
    {
      label: "Positions",
      value: `${election.positions_count} Open Position${election.positions_count === 1 ? "" : "s"}`,
      note: `${candidatesCount} Candidate${candidatesCount === 1 ? "" : "s"}`,
      noteClassName: "text-black",
    },
    {
      label: "Your Household",
      value: ballot.has_household_voted ? "Ballot Recorded" : "Not Voted Yet",
      note: `1 vote per household · ${lotLabel}`,
      noteClassName: "text-[#009966]",
    },
  ];

  const infoMessage: Record<typeof status, string> = {
    upcoming: `Voting opens on ${formatElectionDate(election.voting_starts_at)}. The ballot will be available once the election opens.`,
    nomination:
      "Nominations are open. Residents can apply for one position on this ballot.",
    voting_open: `Important Information: Please review the candidate profiles before casting your vote. Ballots are anonymous and locked to ${lotLabel}.`,
    voting_closed:
      "Voting has closed. Results will be published once counting is complete.",
    complete: election.is_result_published
      ? "This election is complete and the official results are published."
      : "This election is complete. Official results have not been published yet.",
  };

  return (
    <div className="max-w-4xl space-y-4">
      <CommunityBackButton label="Back to Elections" onClick={onBack} />

      <ReuseCard className="overflow-hidden">
        <CommunityNavyHeader className="sm:py-6">
          <p className="text-xs font-bold uppercase tracking-wide text-[#8ec5ff]">
            Community Election · {statusMeta.label}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            {election.title}
          </h2>
          {election.description && (
            <p className="mt-1 text-xs font-medium tracking-wide text-white">
              {election.description}
            </p>
          )}
        </CommunityNavyHeader>

        <div className="space-y-4 p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {infoTiles.map((tile) => (
              <div
                key={tile.label}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm text-black">{tile.label}</p>
                <p className="mt-1 text-sm font-semibold text-black">
                  {tile.value}
                </p>
                <p className={`text-sm font-semibold ${tile.noteClassName}`}>
                  {tile.note}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-medium text-[#1c398e]">
            {infoMessage[status]}
          </div>

          {status === "voting_open" && ballot.has_household_voted && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-[#007a55]">
              <CheckCircle2 className="size-4 shrink-0" />
              Your household ballot has been recorded for this election.
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            {status === "nomination" && (
              <Button type="button" onClick={onApplyNomination} className={primaryClass}>
                Apply for Nomination
              </Button>
            )}
            {status === "voting_open" && !ballot.has_household_voted && (
              <Button type="button" onClick={onOpenBallot} className={primaryClass}>
                Open Household Ballot
              </Button>
            )}
            {showResults && (
              <Button type="button" onClick={onViewResults} className={primaryClass}>
                View Election Results
              </Button>
            )}
          </div>
        </div>
      </ReuseCard>

      {positions.length > 0 && (
        <div className="space-y-4">
          <CommunitySectionLabel>Positions &amp; Candidates</CommunitySectionLabel>
          {positions.map((position) => (
            <ElectionPositionCard key={position.id} position={position} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ElectionDetailView;
