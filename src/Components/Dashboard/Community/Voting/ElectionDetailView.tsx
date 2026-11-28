import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IElectionSummary } from "@/types";
import CommunityNavyHeader from "../shared/CommunityNavyHeader";

interface ElectionDetailViewProps {
  election: IElectionSummary;
  onOpenBallot: () => void;
  onViewResults: () => void;
}

const ElectionDetailView = ({
  election,
  onOpenBallot,
  onViewResults,
}: ElectionDetailViewProps) => {
  const infoTiles = [
    {
      label: "Voting Period",
      value: election.votingPeriod,
      note: election.closesInLabel,
      noteClassName: "text-[#c2410c]",
    },
    {
      label: "Positions",
      value: `${election.openPositionsCount} Open Positions`,
      note: "Executive Committee",
      noteClassName: "text-black",
    },
    {
      label: "Election Type",
      value: election.electionType,
      note: election.eligibilityLabel,
      noteClassName: "text-[#009966]",
    },
  ];

  return (
    <ReuseCard className="max-w-4xl overflow-hidden">
      <CommunityNavyHeader className="sm:py-6">
        <p className="text-xs font-bold uppercase tracking-wide text-[#8ec5ff]">
          Community Election · Your Vote. A Stronger Community
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {election.title}
        </h2>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-white">
          View full details about this election and cast your verified household
          ballot.
        </p>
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
          Important Information: Please review the election rules, candidate
          profiles, and documents before casting your vote. Ballots are anonymous
          and locked to Lot 125.
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            onClick={onOpenBallot}
            className="h-10 rounded-md bg-[#155dfc] px-5 text-sm font-semibold text-white hover:bg-[#0f4fe0]"
          >
            Open Household Ballot
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onViewResults}
            className="h-10 rounded-md border-slate-200 bg-white px-5 text-sm font-semibold text-black shadow-none hover:bg-slate-50 hover:text-black"
          >
            View Election Result Details
          </Button>
        </div>
      </div>
    </ReuseCard>
  );
};

export default ElectionDetailView;
