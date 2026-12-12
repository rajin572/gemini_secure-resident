import { ArrowRight, CheckCircle2 } from "lucide-react";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IElectionListItem } from "@/types";
import {
  formatVotingPeriod,
  getElectionStatusMeta,
  getElectionTimingNote,
} from "./electionUtils";

interface ElectionCardProps {
  election: IElectionListItem;
  onOpen: (electionId: number) => void;
}

const ElectionCard = ({ election, onOpen }: ElectionCardProps) => {
  const status = getElectionStatusMeta(election.status);

  return (
    <ReuseCard className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <Tag theme={status.theme} className="rounded-md px-2 py-0.5 text-[11px]">
          {status.label}
        </Tag>
        {election.has_resident_voted && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#009966]">
            <CheckCircle2 className="size-3.5" />
            Voted
          </span>
        )}
      </div>

      <h3 className="mt-3 line-clamp-2 text-lg font-semibold leading-snug text-black">
        {election.title}
      </h3>
      <p className="mt-1 text-xs text-black">
        {formatVotingPeriod(election.voting_starts_at, election.voting_ends_at)}
      </p>
      <p className={`mt-0.5 text-xs font-semibold ${status.textClassName}`}>
        {getElectionTimingNote(
          election.status,
          election.voting_starts_at,
          election.voting_ends_at
        )}
      </p>

      <div className="mt-4 mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
          <p className="text-[11px] text-black">Positions</p>
          <p className="text-sm font-semibold text-black">
            {election.positions_count}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
          <p className="text-[11px] text-black">Candidates</p>
          <p className="text-sm font-semibold text-black">
            {election.candidates_count}
          </p>
        </div>
      </div>

      <div className="mt-auto flex justify-end border-t border-slate-200 pt-3">
        <button
          type="button"
          onClick={() => onOpen(election.id)}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#155dfc] hover:text-[#0f4fe0]"
        >
          <span>View Election</span>
          <ArrowRight className="size-3" />
        </button>
      </div>
    </ReuseCard>
  );
};

export default ElectionCard;
