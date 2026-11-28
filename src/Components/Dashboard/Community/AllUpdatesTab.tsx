import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Download,
  FileText,
  Gavel,
  Vote,
} from "lucide-react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import {
  ICommunityBylawDoc,
  ICommunityIncidentItem,
  ICommunityMeeting,
  ICommunityNoticeItem,
  IElectionSummary,
  TCommunityTab,
} from "@/types";
import { toast } from "sonner";

interface AllUpdatesTabProps {
  election: IElectionSummary;
  incidents: ICommunityIncidentItem[];
  notices: ICommunityNoticeItem[];
  meetings: ICommunityMeeting[];
  bylaws: ICommunityBylawDoc[];
  onNavigateTab: (tab: TCommunityTab) => void;
  onOpenNotice: (noticeId: string) => void;
  onOpenIncident: (incidentId: string) => void;
  onReportIssue: () => void;
  onOpenVotingBallot: () => void;
  onOpenVotingResults: () => void;
}

const AllUpdatesTab = ({
  election,
  incidents,
  notices,
  meetings,
  bylaws,
  onNavigateTab,
  onOpenNotice,
  onOpenIncident,
  onReportIssue,
  onOpenVotingBallot,
  onOpenVotingResults,
}: AllUpdatesTabProps) => {
  const quickCards = [
    {
      icon: Vote,
      iconClassName: "text-[#0d5ef4]",
      badge: "Ballot Open",
      badgeClassName: "text-[#00a86b]",
      title: "E-Voting",
      subtitle: election.title,
      tab: "voting" as TCommunityTab,
    },
    {
      icon: Calendar,
      iconClassName: "text-[#7c3aed]",
      badge: `${meetings.length} scheduled`,
      badgeClassName: "text-slate-400",
      title: "Meetings",
      subtitle: "AGM & Town Halls",
      tab: "meetings" as TCommunityTab,
    },
    {
      icon: AlertTriangle,
      iconClassName: "text-[#ea580c]",
      badge: `${incidents.filter((i) => i.status === "In Progress").length} active`,
      badgeClassName: "text-[#ea580c]",
      title: "Incidents",
      subtitle: "Safety & patrol reports",
      tab: "incidents" as TCommunityTab,
    },
    {
      icon: Gavel,
      iconClassName: "text-slate-600",
      badge: `${bylaws.length} charters`,
      badgeClassName: "text-slate-400",
      title: "Bylaws",
      subtitle: "Official estate documents",
      tab: "bylaws" as TCommunityTab,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {quickCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => onNavigateTab(card.tab)}
              className="rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 p-4 text-left transition-colors cursor-pointer shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <Icon className={`size-4 ${card.iconClassName}`} />
                <span className={`text-[11px] font-semibold ${card.badgeClassName}`}>
                  {card.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 mt-2.5">
                {card.title}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                {card.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#071e46] p-5 sm:p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-[#10b981]">
            Active · Ballot Open
          </p>
          <h2 className="text-base sm:text-lg font-bold text-white">
            {election.title}
          </h2>
          <p className="text-xs text-[#9fb3cf]">
            {election.endsAtLabel} · {election.openPositionsCount} Positions |{" "}
            {election.totalCandidatesCount} Candidates
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenVotingResults}
            className="h-9 rounded-lg bg-[#2b3f63] hover:bg-[#354c75] px-4 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            View Results
          </button>
          <button
            type="button"
            onClick={onOpenVotingBallot}
            className="h-9 rounded-lg bg-[#0d5ef4] hover:bg-[#0b52d6] px-4 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Vote Now
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              Incidents &amp; Safety Reports
            </h3>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <button
                type="button"
                onClick={onReportIssue}
                className="text-[#eb2222] hover:text-[#c81e1e] cursor-pointer"
              >
                + Report Issue
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("incidents")}
                className="text-[#0d5ef4] hover:text-[#0b52d6] cursor-pointer"
              >
                View All
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {incidents.slice(0, 3).map((item) => (
              <button
                key={item._id}
                type="button"
                onClick={() => onOpenIncident(item._id)}
                className="w-full py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-3 text-left hover:bg-slate-50/70 -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs sm:text-[13px] font-bold text-slate-900 truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-slate-500">{item.location}</p>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <Tag
                  theme={item.status === "Completed" ? "success" : "warning"}
                  className="shrink-0 rounded-md px-2 py-0.5 text-[10px]"
                >
                  {item.status}
                </Tag>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              Official Notices
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("notices")}
              className="text-xs font-semibold text-[#0d5ef4] hover:text-[#0b52d6] cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {notices.slice(0, 3).map((notice) => (
              <div
                key={notice._id}
                className="py-3 first:pt-1 last:pb-1 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-slate-400">
                    {notice.publishedLabel}
                  </span>
                  {notice.isImportant && (
                    <span className="font-semibold text-[#eb2222]">
                      Important
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-[13px] font-bold text-slate-900">
                  {notice.title}
                </p>
                <p className="text-xs text-slate-500 line-clamp-2">
                  {notice.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenNotice(notice._id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0d5ef4] hover:text-[#0b52d6] cursor-pointer pt-0.5"
                >
                  <span>Read Notice</span>
                  <ArrowRight className="size-3" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">Meetings</h3>
            <button
              type="button"
              onClick={() => onNavigateTab("meetings")}
              className="text-xs font-semibold text-[#0d5ef4] hover:text-[#0b52d6] cursor-pointer"
            >
              Manage RSVPs
            </button>
          </div>

          <div className="space-y-3">
            {meetings.map((meeting) => (
              <button
                key={meeting._id}
                type="button"
                onClick={() => onNavigateTab("meetings")}
                className="w-full rounded-xl border border-slate-200/80 hover:border-slate-300 p-3.5 flex items-center gap-3.5 text-left transition-colors cursor-pointer"
              >
                <div className="flex size-11 shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-blue-50/70">
                  <span className="text-[9px] font-bold uppercase text-[#0d5ef4]">
                    {meeting.monthLabel}
                  </span>
                  <span className="text-sm font-bold text-[#0b172a] leading-tight">
                    {meeting.dayNumber}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#00a86b]">
                    {meeting.rsvpStatusLabel}
                  </p>
                  <p className="text-xs sm:text-[13px] font-bold text-slate-900 truncate">
                    {meeting.title}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {meeting.venueShort}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              Official Estate Bylaws
            </h3>
            <span className="text-[11px] text-slate-400">
              {bylaws.length} Documents
            </span>
          </div>

          <div className="space-y-2.5">
            {bylaws.map((doc) => (
              <div
                key={doc._id}
                className="rounded-xl border border-slate-200/80 px-3.5 py-2.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0d5ef4]">
                    <FileText className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {doc.fileName}
                    </p>
                    <p className="text-[11px] text-slate-400">{doc.fileSize}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toast.info(`Downloading ${doc.fileName}...`)}
                  aria-label={`Download ${doc.fileName}`}
                  className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer p-1"
                >
                  <Download className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AllUpdatesTab;
