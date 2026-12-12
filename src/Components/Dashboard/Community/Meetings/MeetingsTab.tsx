import { useState } from "react";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import useCommunityId from "@/hooks/useCommunityId";
import { useGetMeetingsQuery } from "@/redux/features/meeting/meetingApi";
import { cn } from "@/lib/utils";
import MeetingDetailCard from "./MeetingDetailCard";
import { MEETING_LIST_LIMIT, getMeetingShortLabel } from "./meetingUtils";

interface MeetingsTabProps {
  initialMeetingId?: number;
}

const MeetingsTab = ({ initialMeetingId }: MeetingsTabProps) => {
  const communityId = useCommunityId();
  const [currentPage, setCurrentPage] = useState(1);
  const [activeId, setActiveId] = useState(initialMeetingId);

  const { data, isFetching } = useGetMeetingsQuery(
    { community_id: communityId ?? 0, page: currentPage, per_page: MEETING_LIST_LIMIT },
    { skip: !communityId, refetchOnMountOrArgChange: true }
  );

  const meetings = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const activeMeeting =
    meetings.find((meeting) => meeting.id === activeId) ?? meetings[0];

  if (isFetching && meetings.length === 0) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  if (!activeMeeting) {
    return (
      <div className="py-10 text-center text-sm text-secondbase-color">
        No meetings scheduled.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {meetings.map((meeting) => (
          <button
            key={meeting.id}
            type="button"
            onClick={() => setActiveId(meeting.id)}
            className={cn(
              "cursor-pointer rounded-lg border px-4 py-2 text-left text-sm font-semibold transition-colors",
              meeting.id === activeMeeting.id
                ? "border-[#101828] bg-[#101828] text-white"
                : "border-slate-200 bg-white text-black hover:bg-slate-50"
            )}
          >
            {getMeetingShortLabel(meeting)}
          </button>
        ))}
      </div>

      {total > MEETING_LIST_LIMIT && (
        <ReusablePagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={MEETING_LIST_LIMIT}
          total={total}
        />
      )}

      <MeetingDetailCard key={activeMeeting.id} listItem={activeMeeting} />
    </div>
  );
};

export default MeetingsTab;
