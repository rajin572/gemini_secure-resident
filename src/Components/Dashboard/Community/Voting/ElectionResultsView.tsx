import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import InitialsAvatar from "@/Components/Dashboard/shared/InitialsAvatar";
import { useGetElectionResultsQuery } from "@/redux/features/election/electionApi";
import CommunityBackButton from "../shared/CommunityBackButton";
import CommunitySectionLabel from "../shared/CommunitySectionLabel";
import DocumentTile from "../shared/DocumentTile";
import { formatVotingPeriod } from "./electionUtils";

interface ElectionResultsViewProps {
  electionId: number;
  onBack: () => void;
}

const ElectionResultsView = ({ electionId, onBack }: ElectionResultsViewProps) => {
  const { data, isFetching } = useGetElectionResultsQuery(electionId, {
    refetchOnMountOrArgChange: true,
  });
  const results = data?.data;

  const backButton = (
    <CommunityBackButton label="Back to Election Details" onClick={onBack} />
  );

  if (isFetching || !results) {
    return (
      <div className="max-w-4xl space-y-4">
        {backButton}
        {isFetching ? (
          <div className="flex justify-center py-20">
            <SpinLoader />
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-secondbase-color">
            Results are not available.
          </div>
        )}
      </div>
    );
  }

  const { election, overall_turnout: turnout } = results;
  const winners = results.results_by_position.flatMap((position) =>
    position.candidates.filter((candidate) => candidate.is_elected)
  );
  const turnoutPercent = Math.min(100, Math.max(0, turnout.turnout_percentage));

  return (
    <div className="max-w-4xl space-y-4">
      {backButton}

      <ReuseCard className="p-5 sm:p-8">
        <p className="text-sm font-semibold text-[#009966]">{election.status}</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-black">
          {election.title} — Results
        </h2>
        <p className="mt-1 text-sm text-black">
          Voting period:{" "}
          {formatVotingPeriod(election.voting_starts_at, election.voting_ends_at)}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-black">Eligible Households</p>
            <p className="mt-2 text-2xl font-semibold text-black">
              {turnout.eligible_households}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-black">Total Votes Cast</p>
            <p className="mt-2 font-mono text-2xl text-black">
              {turnout.ballots_cast} ({turnout.turnout_percentage}%)
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-black">Overall Turnout</p>
            <p className="mt-2 font-mono text-2xl text-[#009966]">
              {turnout.turnout_percentage}%
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#009966]"
                style={{ width: `${turnoutPercent}%` }}
              />
            </div>
          </div>
        </div>
        <p className="mt-2 text-xs text-black">{turnout.summary_label}</p>

        {winners.length > 0 && (
          <>
            <CommunitySectionLabel className="mt-6">
              {`Elected Candidates (${winners.length} Position${winners.length === 1 ? "" : "s"} Filled)`}
            </CommunitySectionLabel>
            <div className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200">
              {winners.map((winner, index) => (
                <div
                  key={`${winner.position_title}-${winner.id}`}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#155dfc] text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-black">{winner.name}</p>
                      <p className="text-sm capitalize text-black">
                        {winner.position_title}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-sm font-semibold text-black">
                    {winner.votes_count} Votes
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {results.results_by_position.map((position) => (
          <div key={position.position_id}>
            <CommunitySectionLabel className="mt-6">
              {`Position: ${position.title}`}
            </CommunitySectionLabel>
            <div className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200">
              {position.candidates.length === 0 && (
                <p className="px-4 py-3 text-sm text-secondbase-color">
                  No candidates for this position.
                </p>
              )}
              {position.candidates.map((candidate) => (
                <div key={candidate.id} className="space-y-2 px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="w-5 shrink-0 font-mono text-xs font-bold text-black">
                        #{candidate.rank}
                      </span>
                      <InitialsAvatar
                        name={candidate.name}
                        imageUrl={candidate.avatar ?? undefined}
                        className="size-9 border-slate-200 text-xs"
                      />
                      <p className="truncate text-sm font-semibold text-black">
                        {candidate.name}
                      </p>
                      {candidate.is_elected && (
                        <Tag theme="success" className="shrink-0 rounded-md px-2 py-0.5 text-[10px]">
                          Elected
                        </Tag>
                      )}
                    </div>
                    <span className="shrink-0 font-mono text-sm text-black">
                      {candidate.votes_count} · {candidate.vote_percentage}%
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-[#155dfc]"
                      style={{
                        width: `${Math.min(100, Math.max(0, candidate.vote_percentage))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {results.election_documents.length > 0 && (
          <>
            <CommunitySectionLabel className="mt-6">
              Election Documents
            </CommunitySectionLabel>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {results.election_documents.map((doc) => (
                <DocumentTile
                  key={doc.id}
                  name={doc.title}
                  meta={doc.file_size ?? "Document"}
                  url={doc.file_path}
                />
              ))}
            </div>
          </>
        )}
      </ReuseCard>
    </div>
  );
};

export default ElectionResultsView;
