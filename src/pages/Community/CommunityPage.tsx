import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import CommunityHubHeader from "@/Components/Dashboard/Community/CommunityHubHeader";
import CommunityTabBar from "@/Components/Dashboard/Community/CommunityTabBar";
import AllUpdatesTab from "@/Components/Dashboard/Community/AllUpdatesTab";
import AmenitiesTab from "@/Components/Dashboard/Community/Amenities/AmenitiesTab";
import NoticesTab from "@/Components/Dashboard/Community/Notices/NoticesTab";
import VotingTab, {
  TVotingScreen,
} from "@/Components/Dashboard/Community/Voting/VotingTab";
import IncidentsTab from "@/Components/Dashboard/Community/Incidents/IncidentsTab";
import MeetingsTab from "@/Components/Dashboard/Community/Meetings/MeetingsTab";
import BylawsTab from "@/Components/Dashboard/Community/Bylaws/BylawsTab";
import { MY_BOOKINGS_ARGS } from "@/Components/Dashboard/Community/Amenities/amenityUtils";
import { NOTICE_LIST_LIMIT } from "@/Components/Dashboard/Community/Notices/noticeUtils";
import {
  ELECTION_LIST_LIMIT,
  getElectionStatus,
  pickFeaturedElection,
} from "@/Components/Dashboard/Community/Voting/electionUtils";
import { INCIDENT_LIST_LIMIT } from "@/Components/Dashboard/Community/Incidents/incidentConstants";
import { MEETING_LIST_LIMIT } from "@/Components/Dashboard/Community/Meetings/meetingUtils";
import { BYLAW_LIST_LIMIT } from "@/Components/Dashboard/Community/Bylaws/bylawConstants";
import useCommunityId from "@/hooks/useCommunityId";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import { useGetNoticesQuery } from "@/redux/features/notice/noticeApi";
import { useGetElectionsQuery } from "@/redux/features/election/electionApi";
import { useGetIncidentsQuery } from "@/redux/features/incident/incidentApi";
import { useGetMeetingsQuery } from "@/redux/features/meeting/meetingApi";
import { useGetDocumentLibraryQuery } from "@/redux/features/documentLibrary/documentLibraryApi";
import { useGetMyAmenityBookingsQuery } from "@/redux/features/amenity/amenityApi";
import { ICommunityHubSummary, TCommunityTab } from "@/types";

const VALID_TABS: TCommunityTab[] = [
  "all",
  "amenities",
  "notices",
  "voting",
  "incidents",
  "meetings",
  "bylaws",
];

interface IDeepLink {
  noticeId?: number;
  incidentId?: number;
  reporting?: boolean;
  electionId?: number;
  votingScreen?: TVotingScreen;
  meetingId?: number;
}

const CommunityPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [deepLink, setDeepLink] = useState<IDeepLink>({});
  const communityId = useCommunityId();
  const { data: meData } = useGetMeQuery();

  const tabParam = searchParams.get("tab") as TCommunityTab | null;
  const activeTab: TCommunityTab =
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : "all";

  const listOptions = { refetchOnMountOrArgChange: true };
  const communityOptions = { ...listOptions, skip: !communityId };

  const { data: noticeData } = useGetNoticesQuery(
    { community_id: communityId ?? 0, page: 1, per_page: NOTICE_LIST_LIMIT },
    communityOptions
  );
  const { data: electionData } = useGetElectionsQuery(
    { page: 1, per_page: ELECTION_LIST_LIMIT },
    listOptions
  );
  const { data: incidentData } = useGetIncidentsQuery(
    { page: 1, per_page: INCIDENT_LIST_LIMIT },
    listOptions
  );
  const { data: meetingData } = useGetMeetingsQuery(
    { community_id: communityId ?? 0, page: 1, per_page: MEETING_LIST_LIMIT },
    communityOptions
  );
  const { data: bylawData } = useGetDocumentLibraryQuery(
    { community_id: communityId ?? 0, page: 1, per_page: BYLAW_LIST_LIMIT },
    communityOptions
  );

  const { data: amenityBookingData } = useGetMyAmenityBookingsQuery(
    MY_BOOKINGS_ARGS,
    listOptions
  );

  const notices = noticeData?.data?.data ?? [];
  const elections = electionData?.data?.data ?? [];
  const incidentCounts = incidentData?.data?.counts;
  const meetings = meetingData?.data?.data ?? [];
  const bylaws = bylawData?.data?.data ?? [];
  const lotNumber = meData?.data?.resident?.lot_number;

  const summary: ICommunityHubSummary = {
    ballotCount: elections.filter(
      (item) => getElectionStatus(item.status) === "voting_open"
    ).length,
    noticesCount: noticeData?.data?.total ?? 0,
    incidentsCount: incidentCounts?.all ?? 0,
    meetingsCount: meetingData?.data?.total ?? 0,
    bylawsCount: bylawData?.data?.total ?? 0,
    lotLabel: lotNumber ? `Lot ${lotNumber}` : "",
  };

  const openTab = (tab: TCommunityTab, link: IDeepLink = {}) => {
    setDeepLink(link);
    setSearchParams(tab === "all" ? {} : { tab }, { replace: false });
  };

  const renderTab = () => {
    switch (activeTab) {
      case "amenities":
        return <AmenitiesTab />;
      case "notices":
        return <NoticesTab initialNoticeId={deepLink.noticeId} />;
      case "voting":
        return (
          <VotingTab
            initialElectionId={deepLink.electionId}
            initialScreen={deepLink.votingScreen}
            onBackToHub={() => openTab("all")}
          />
        );
      case "incidents":
        return (
          <IncidentsTab
            initialIncidentId={deepLink.incidentId}
            initialReporting={deepLink.reporting}
          />
        );
      case "meetings":
        return <MeetingsTab initialMeetingId={deepLink.meetingId} />;
      case "bylaws":
        return <BylawsTab />;
      default:
        return (
          <AllUpdatesTab
            election={pickFeaturedElection(elections)}
            incidents={incidentData?.data?.reports?.data ?? []}
            activeIncidentsCount={incidentCounts?.in_progress ?? 0}
            notices={notices}
            meetings={meetings}
            meetingsCount={summary.meetingsCount}
            bylaws={bylaws}
            bylawsCount={summary.bylawsCount}
            onNavigateTab={(tab) => openTab(tab)}
            onOpenNotice={(noticeId) => openTab("notices", { noticeId })}
            onOpenIncident={(incidentId) => openTab("incidents", { incidentId })}
            onReportIssue={() => openTab("incidents", { reporting: true })}
            onOpenElection={(electionId, votingScreen) =>
              openTab("voting", { electionId, votingScreen })
            }
            onOpenMeeting={(meetingId) => openTab("meetings", { meetingId })}
          />
        );
    }
  };

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <CommunityHubHeader summary={summary} onSelectTab={(tab) => openTab(tab)} />
      <CommunityTabBar
        activeTab={activeTab}
        onChange={(tab) => openTab(tab)}
        amenitiesCount={amenityBookingData?.data?.total ?? 0}
        noticesCount={summary.noticesCount}
      />
      {renderTab()}
    </PageWraper>
  );
};

export default CommunityPage;
