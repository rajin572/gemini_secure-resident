import { Users } from "lucide-react";
import { ICommunityHubSummary, TCommunityTab } from "@/types";

interface CommunityHubHeaderProps {
  summary: ICommunityHubSummary;
  onSelectTab: (tab: TCommunityTab) => void;
}

const CommunityHubHeader = ({
  summary,
  onSelectTab,
}: CommunityHubHeaderProps) => {
  const summaryCards: Array<{
    count: number;
    label: string;
    tab: TCommunityTab;
  }> = [
    { count: summary.ballotCount, label: "Ballot", tab: "voting" },
    { count: summary.noticesCount, label: "Notices", tab: "notices" },
    { count: summary.incidentsCount, label: "Incidents", tab: "incidents" },
    { count: summary.meetingsCount, label: "Meetings", tab: "meetings" },
    { count: summary.bylawsCount, label: "Bylaws", tab: "bylaws" },
  ];

  return (
    <section className="rounded-2xl bg-[#071e46] p-5 sm:p-6 text-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#0d5ef4] text-white shadow-xs">
            <Users className="size-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              Community Hub
            </h1>
            <p className="text-xs text-white">
              Governance, notices, incidents &amp; events
            </p>
          </div>
        </div>

        {summary.lotLabel && (
          <span className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-black shadow-2xs">
            {summary.lotLabel}
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {summaryCards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onSelectTab(card.tab)}
            className="rounded-xl bg-white hover:bg-slate-50 px-4 py-3 text-center transition-colors cursor-pointer shadow-2xs"
          >
            <p className="text-base sm:text-lg font-bold text-black leading-tight">
              {card.count}
            </p>
            <p className="text-[11px] font-medium text-black mt-0.5">
              {card.label}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CommunityHubHeader;
