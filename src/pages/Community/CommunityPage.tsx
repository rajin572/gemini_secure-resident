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
import {
  DUMMY_AMENITIES,
  DUMMY_AMENITY_BOOKINGS,
  DUMMY_BYLAWS,
  DUMMY_COMMUNITY_SUMMARY,
  DUMMY_ELECTION,
  DUMMY_INCIDENTS,
  DUMMY_MEETINGS,
  DUMMY_NOTICES,
  DUMMY_SAVED_CARDS,
} from "@/Components/Dashboard/Community/communityDummyData";
import { TCommunityTab } from "@/types";
// import { useGetCommunityHubOverviewQuery } from "@/redux/features/community/communityApi";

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
  noticeId?: string;
  incidentId?: string;
  reporting?: boolean;
  votingScreen?: TVotingScreen;
}

const CommunityPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [deepLink, setDeepLink] = useState<IDeepLink>({});

  const tabParam = searchParams.get("tab") as TCommunityTab | null;
  const activeTab: TCommunityTab =
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : "all";

  // TODO: wire to useGetCommunityHubOverviewQuery once the endpoint exists.
  // const { data } = useGetCommunityHubOverviewQuery(undefined, {
  //   refetchOnMountOrArgChange: true,
  // });
  // const overview = data?.data;
  const summary = DUMMY_COMMUNITY_SUMMARY;
  const amenities = DUMMY_AMENITIES;
  const bookings = DUMMY_AMENITY_BOOKINGS;
  const savedCards = DUMMY_SAVED_CARDS;
  const notices = DUMMY_NOTICES;
  const election = DUMMY_ELECTION;
  const incidents = DUMMY_INCIDENTS;
  const meetings = DUMMY_MEETINGS;
  const bylaws = DUMMY_BYLAWS;

  const openTab = (tab: TCommunityTab, link: IDeepLink = {}) => {
    setDeepLink(link);
    setSearchParams(tab === "all" ? {} : { tab }, { replace: false });
  };

  const renderTab = () => {
    switch (activeTab) {
      case "amenities":
        return (
          <AmenitiesTab
            amenities={amenities}
            bookings={bookings}
            savedCards={savedCards}
          />
        );
      case "notices":
        return (
          <NoticesTab notices={notices} initialNoticeId={deepLink.noticeId} />
        );
      case "voting":
        return (
          <VotingTab
            election={election}
            initialScreen={deepLink.votingScreen}
            onBackToHub={() => openTab("all")}
          />
        );
      case "incidents":
        return (
          <IncidentsTab
            incidents={incidents}
            initialIncidentId={deepLink.incidentId}
            initialReporting={deepLink.reporting}
          />
        );
      case "meetings":
        return <MeetingsTab meetings={meetings} />;
      case "bylaws":
        return <BylawsTab bylaws={bylaws} />;
      default:
        return (
          <AllUpdatesTab
            election={election}
            incidents={incidents}
            notices={notices}
            meetings={meetings}
            bylaws={bylaws}
            onNavigateTab={(tab) => openTab(tab)}
            onOpenNotice={(noticeId) => openTab("notices", { noticeId })}
            onOpenIncident={(incidentId) => openTab("incidents", { incidentId })}
            onReportIssue={() => openTab("incidents", { reporting: true })}
            onOpenVotingBallot={() => openTab("voting", { votingScreen: "ballot" })}
            onOpenVotingResults={() =>
              openTab("voting", { votingScreen: "results" })
            }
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
        amenitiesCount={bookings.length}
        noticesCount={notices.length}
      />
      {renderTab()}
    </PageWraper>
  );
};

export default CommunityPage;
