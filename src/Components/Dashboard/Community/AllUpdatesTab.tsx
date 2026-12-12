import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Gavel,
  Vote,
} from "lucide-react";
import {
  IDocumentLibraryItem,
  IIncidentReport,
  IMeeting,
  IElectionListItem,
  INotice,
  TCommunityTab,
} from "@/types";
import dayjs from "dayjs";
import { formatReceiptDateTime } from "@/utils/dateFormet";
import IncidentStatusTag from "./Incidents/IncidentStatusTag";
import { getMeetingRsvpLabel } from "./Meetings/meetingUtils";
import DocumentTile from "./shared/DocumentTile";
import { getAttachmentName } from "@/Components/ui/CustomUi/AttachmentViewer/attachmentUtils";
import { getNoticePublishedLabel } from "./Notices/noticeUtils";
import {
  canViewElectionResults,
  formatElectionDate,
  getElectionStatus,
  getElectionStatusMeta,
} from "./Voting/electionUtils";
import { TVotingScreen } from "./Voting/VotingTab";

interface AllUpdatesTabProps {
  election?: IElectionListItem;
  incidents: IIncidentReport[];
  activeIncidentsCount: number;
  notices: INotice[];
  meetings: IMeeting[];
  meetingsCount: number;
  bylaws: IDocumentLibraryItem[];
  bylawsCount: number;
  onNavigateTab: (tab: TCommunityTab) => void;
  onOpenNotice: (noticeId: number) => void;
  onOpenIncident: (incidentId: number) => void;
  onOpenMeeting: (meetingId: number) => void;
  onReportIssue: () => void;
  onOpenElection: (electionId: number, screen: TVotingScreen) => void;
}

const AllUpdatesTab = ({
  election,
  incidents,
  activeIncidentsCount,
  notices,
  meetings,
  meetingsCount,
  bylaws,
  bylawsCount,
  onNavigateTab,
  onOpenNotice,
  onOpenIncident,
  onOpenMeeting,
  onReportIssue,
  onOpenElection,
}: AllUpdatesTabProps) => {
  const electionStatus = election ? getElectionStatusMeta(election.status) : null;
  const electionAction = (() => {
    if (!election) return null;
    const status = getElectionStatus(election.status);
    if (status === "voting_open" && !election.has_resident_voted) {
      return { label: "Vote Now", screen: "ballot" as TVotingScreen };
    }
    if (status === "nomination") {
      return { label: "Apply for Nomination", screen: "details" as TVotingScreen };
    }
    if (canViewElectionResults(election.status, election.is_result_published)) {
      return { label: "View Results", screen: "results" as TVotingScreen };
    }
    return null;
  })();

  const quickCards = [
    {
      icon: Vote,
      iconClassName: "text-[#0d5ef4]",
      badge: electionStatus?.label ?? "No elections",
      badgeClassName: electionStatus?.textClassName ?? "text-black",
      title: "E-Voting",
      subtitle: election?.title ?? "Community elections",
      tab: "voting" as TCommunityTab,
    },
    {
      icon: Calendar,
      iconClassName: "text-[#7c3aed]",
      badge: `${meetingsCount} scheduled`,
      badgeClassName: "text-black",
      title: "Meetings",
      subtitle: "AGM & Town Halls",
      tab: "meetings" as TCommunityTab,
    },
    {
      icon: AlertTriangle,
      iconClassName: "text-[#ea580c]",
      badge: `${activeIncidentsCount} active`,
      badgeClassName: "text-[#ea580c]",
      title: "Incidents",
      subtitle: "Safety & patrol reports",
      tab: "incidents" as TCommunityTab,
    },
    {
      icon: Gavel,
      iconClassName: "text-black",
      badge: `${bylawsCount} documents`,
      badgeClassName: "text-black",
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
              <p className="text-xs sm:text-sm font-bold text-black mt-2.5">
                {card.title}
              </p>
              <p className="text-[11px] text-black mt-0.5 truncate">
                {card.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {election && electionStatus && (
        <div className="rounded-2xl bg-[#071e46] p-5 sm:p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-[#10b981]">
              {electionStatus.label}
            </p>
            <h2 className="text-base sm:text-lg font-bold text-white">
              {election.title}
            </h2>
            <p className="text-xs text-white">
              Voting ends {formatElectionDate(election.voting_ends_at)} ·{" "}
              {election.positions_count} Positions |{" "}
              {election.candidates_count} Candidates
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenElection(election.id, "details")}
              className="h-9 rounded-lg bg-[#2b3f63] hover:bg-[#354c75] px-4 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              View Details
            </button>
            {electionAction && (
              <button
                type="button"
                onClick={() => onOpenElection(election.id, electionAction.screen)}
                className="h-9 rounded-lg bg-[#0d5ef4] hover:bg-[#0b52d6] px-4 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {electionAction.label}
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-black">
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
            {incidents.length === 0 && (
              <p className="py-6 text-center text-xs text-secondbase-color">
                No incident reports yet.
              </p>
            )}
            {incidents.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenIncident(item.id)}
                className="w-full py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-3 text-left hover:bg-slate-50/70 -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs sm:text-[13px] font-bold text-black truncate">
                    {item.classification}
                  </p>
                  <p className="text-[11px] text-black">
                    {item.location_details} · {formatReceiptDateTime(item.created_at)}
                  </p>
                  <p className="text-xs text-black line-clamp-2">{item.details}</p>
                </div>
                <IncidentStatusTag
                  status={item.status}
                  className="px-2 py-0.5 text-[10px]"
                />
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-black">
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
            {notices.length === 0 && (
              <p className="py-6 text-center text-xs text-secondbase-color">
                No notices yet.
              </p>
            )}
            {notices.slice(0, 3).map((notice) => (
              <div
                key={notice.id}
                className="py-3 first:pt-1 last:pb-1 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-black">
                    {getNoticePublishedLabel(notice)}
                  </span>
                  {notice.is_important && (
                    <span className="font-semibold text-[#eb2222]">
                      Important
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-[13px] font-bold text-black">
                  {notice.notice_title}
                </p>
                <p className="text-xs text-black line-clamp-2">
                  {notice.description}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenNotice(notice.id)}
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
            <h3 className="text-sm font-bold text-black">Meetings</h3>
            <button
              type="button"
              onClick={() => onNavigateTab("meetings")}
              className="text-xs font-semibold text-[#0d5ef4] hover:text-[#0b52d6] cursor-pointer"
            >
              Manage RSVPs
            </button>
          </div>

          <div className="space-y-3">
            {meetings.length === 0 && (
              <p className="py-6 text-center text-xs text-secondbase-color">
                No meetings scheduled.
              </p>
            )}
            {meetings.slice(0, 3).map((meeting) => (
              <button
                key={meeting.id}
                type="button"
                onClick={() => onOpenMeeting(meeting.id)}
                className="w-full rounded-xl border border-slate-200/80 hover:border-slate-300 p-3.5 flex items-center gap-3.5 text-left transition-colors cursor-pointer"
              >
                <div className="flex size-11 shrink-0 flex-col items-center justify-center rounded-xl border border-blue-100 bg-blue-50/70">
                  <span className="text-[9px] font-bold uppercase text-[#0d5ef4]">
                    {dayjs(meeting.meeting_date).format("MMM")}
                  </span>
                  <span className="text-sm font-bold text-[#0b172a] leading-tight">
                    {dayjs(meeting.meeting_date).format("D")}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#00a86b]">
                    {getMeetingRsvpLabel(meeting)}
                  </p>
                  <p className="text-xs sm:text-[13px] font-bold text-black truncate">
                    {meeting.meeting_title}
                  </p>
                  <p className="text-[11px] text-black truncate">
                    {meeting.meeting_classification}
                    {meeting.location ? ` · ${meeting.location}` : ""}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-black">
              Official Estate Bylaws
            </h3>
            <span className="text-[11px] text-black">
              {bylawsCount} Documents
            </span>
          </div>

          <div className="space-y-2.5">
            {bylaws.length === 0 && (
              <p className="py-6 text-center text-xs text-secondbase-color">
                No documents published yet.
              </p>
            )}
            {bylaws.slice(0, 4).map((doc) => (
              <DocumentTile
                key={doc.id}
                name={doc.document_title}
                meta={`${getAttachmentName(doc.attachment).split(".").pop()?.toUpperCase() ?? "FILE"} · Published ${dayjs(doc.created_at).format("D MMM YYYY")}`}
                url={doc.attachment}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AllUpdatesTab;
