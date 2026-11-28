import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IElectionSummary } from "@/types";
import CommunitySectionLabel from "../shared/CommunitySectionLabel";
import DocumentTile from "../shared/DocumentTile";

interface ElectionResultsViewProps {
  election: IElectionSummary;
  onBackToDetails: () => void;
}

const ElectionResultsView = ({
  election,
  onBackToDetails,
}: ElectionResultsViewProps) => {
  const winners = election.positions.map((position) => {
    const top = [...position.candidates].sort(
      (a, b) => b.votesCount - a.votesCount
    )[0];
    return {
      _id: position._id,
      name: top.name,
      role: position.title.replace("POSITION: ", "").toLowerCase(),
      votes: top.votesCount,
    };
  });

  return (
    <ReuseCard className="max-w-4xl p-5 sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#009966]">
            Election Completed
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-black">
            {election.title} — Results
          </h2>
          <p className="mt-1 text-sm text-black">
            Results finalized and certified by the Election Committee.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToDetails}
          className="shrink-0 cursor-pointer text-xs font-medium text-[#155dfc] hover:underline"
        >
          Back to Details
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-black">Eligible Households</p>
          <p className="mt-2 text-2xl font-semibold text-black">
            {election.eligibleHouseholds}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-black">Total Votes Cast</p>
          <p className="mt-2 font-mono text-2xl text-black">
            {election.totalVotesCast} ({election.turnoutPercent}%)
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-black">Overall Turnout</p>
          <p className="mt-2 font-mono text-2xl text-[#009966]">
            {election.turnoutPercent}%
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[#009966]"
              style={{ width: `${election.turnoutPercent}%` }}
            />
          </div>
        </div>
      </div>

      <CommunitySectionLabel className="mt-6">
        {`Elected Candidates (${winners.length} Positions Filled)`}
      </CommunitySectionLabel>
      <div className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {winners.map((winner, index) => (
          <div
            key={winner._id}
            className="flex items-center justify-between gap-3 px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#155dfc] text-xs font-bold text-white">
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-black">{winner.name}</p>
                <p className="text-sm capitalize text-black">{winner.role}</p>
              </div>
            </div>
            <span className="shrink-0 font-mono text-sm font-semibold text-black">
              {winner.votes} Votes
            </span>
          </div>
        ))}
      </div>

      <CommunitySectionLabel className="mt-6">
        Election Documents
      </CommunitySectionLabel>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {election.documents.map((doc) => (
          <DocumentTile key={doc._id} name={doc.name} meta={doc.size} />
        ))}
      </div>
    </ReuseCard>
  );
};

export default ElectionResultsView;
