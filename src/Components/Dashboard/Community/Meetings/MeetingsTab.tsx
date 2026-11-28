import { useState } from "react";
import { ICommunityMeeting, TRsvpChoice } from "@/types";
import { cn } from "@/lib/utils";
import MeetingDetailCard from "./MeetingDetailCard";
// import { useUpdateMeetingRsvpMutation } from "@/redux/features/community/communityApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface MeetingsTabProps {
  meetings: ICommunityMeeting[];
}

const MeetingsTab = ({ meetings }: MeetingsTabProps) => {
  const [activeId, setActiveId] = useState(meetings[0]._id);
  const [rsvpByMeeting, setRsvpByMeeting] = useState<
    Record<string, TRsvpChoice>
  >(() =>
    Object.fromEntries(meetings.map((meeting) => [meeting._id, meeting.selectedRsvp]))
  );

  // TODO: wire to useUpdateMeetingRsvpMutation once the endpoint exists.
  // const [updateRsvp] = useUpdateMeetingRsvpMutation();

  const activeMeeting = meetings.find((meeting) => meeting._id === activeId);
  if (!activeMeeting) return null;

  const handleRsvpChange = async (choice: TRsvpChoice) => {
    // const res = await tryCatchWrapper(
    //   updateRsvp,
    //   { body: { meetingId: activeMeeting._id, rsvpChoice: choice } },
    //   { toastLoadingMessage: "Saving RSVP..." }
    // );
    // if (!res?.success) return;
    setRsvpByMeeting((prev) => ({ ...prev, [activeMeeting._id]: choice }));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {meetings.map((meeting) => (
          <button
            key={meeting._id}
            type="button"
            onClick={() => setActiveId(meeting._id)}
            className={cn(
              "cursor-pointer rounded-lg border px-4 py-2 text-left text-sm font-semibold transition-colors",
              meeting._id === activeId
                ? "border-[#101828] bg-[#101828] text-white"
                : "border-slate-200 bg-white text-black hover:bg-slate-50"
            )}
          >
            {meeting.shortLabel}
          </button>
        ))}
      </div>

      <MeetingDetailCard
        meeting={activeMeeting}
        rsvp={rsvpByMeeting[activeMeeting._id]}
        onRsvpChange={handleRsvpChange}
      />
    </div>
  );
};

export default MeetingsTab;
