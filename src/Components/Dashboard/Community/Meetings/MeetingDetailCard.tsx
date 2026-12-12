import { useState } from "react";
import { Video } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import {
  useConfirmMeetingAttendanceMutation,
  useGetMeetingDetailsQuery,
} from "@/redux/features/meeting/meetingApi";
import { IMeeting, TMeetingAttendance } from "@/types";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import CommunityNavyHeader from "../shared/CommunityNavyHeader";
import CommunitySectionLabel from "../shared/CommunitySectionLabel";
import RsvpOptions from "./RsvpOptions";
import {
  getAttendanceLabel,
  getMeetingDateTimeLocation,
  getMeetingRsvpLabel,
  isMeetingPast,
} from "./meetingUtils";

interface MeetingDetailCardProps {
  listItem: IMeeting;
}

const MeetingDetailCard = ({ listItem }: MeetingDetailCardProps) => {
  const [choice, setChoice] = useState<TMeetingAttendance>();
  const { data, isFetching } = useGetMeetingDetailsQuery(listItem.id, {
    refetchOnMountOrArgChange: true,
  });
  const [confirmAttendance, { isLoading }] = useConfirmMeetingAttendanceMutation();

  const meeting = data?.data ? { ...listItem, ...data.data } : undefined;

  if (!meeting) {
    return (
      <ReuseCard className="max-w-4xl py-16">
        {isFetching ? (
          <div className="flex justify-center">
            <SpinLoader />
          </div>
        ) : (
          <p className="text-center text-sm text-secondbase-color">
            Meeting not found.
          </p>
        )}
      </ReuseCard>
    );
  }

  const past = isMeetingPast(meeting);
  const agenda = meeting.agenda ?? [];

  const handleRsvp = async (status: TMeetingAttendance) => {
    const formData = new FormData();
    formData.append("status", status);
    const res = await tryCatchWrapper(
      confirmAttendance,
      { params: { id: meeting.id }, body: formData },
      { toastLoadingMessage: "Saving RSVP..." }
    );
    if (res?.success) setChoice(status);
  };

  return (
    <ReuseCard className="max-w-4xl overflow-hidden">
      <CommunityNavyHeader className="sm:py-6">
        <p className="text-xs font-semibold text-[#05df72]">
          {meeting.meeting_classification} ·{" "}
          {choice ? `RSVP: ${getAttendanceLabel(choice)}` : getMeetingRsvpLabel(meeting)}
        </p>
        <h2 className="mt-2 line-clamp-3 text-xl font-semibold tracking-tight sm:text-2xl">
          {meeting.meeting_title}
        </h2>
        <p className="mt-1 text-sm text-white">{getMeetingDateTimeLocation(meeting)}</p>
      </CommunityNavyHeader>

      <div className="space-y-6 p-5 sm:p-8">
        {meeting.meeting_link && (
          <div className="flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Video className="size-5 shrink-0 text-[#155dfc]" />
              <div>
                <p className="text-sm font-semibold text-black">
                  Hybrid Online Broadcast
                </p>
                <p className="text-xs text-black">
                  Join the meeting online using the official meeting link.
                </p>
              </div>
            </div>
            <Button
              asChild
              className="h-9 shrink-0 rounded-md bg-[#155dfc] px-4 text-xs font-semibold text-white hover:bg-[#0f4fe0]"
            >
              <a href={meeting.meeting_link} target="_blank" rel="noopener noreferrer">
                Join Stream
              </a>
            </Button>
          </div>
        )}

        <div className="space-y-3">
          <CommunitySectionLabel>Your Household RSVP</CommunitySectionLabel>
          <RsvpOptions
            meeting={meeting}
            value={choice}
            disabled={past || isLoading}
            onChange={handleRsvp}
          />
          {past && (
            <p className="text-xs text-black">
              This meeting has ended. RSVP is closed.
            </p>
          )}
        </div>

        {agenda.length > 0 && (
          <div className="space-y-3">
            <CommunitySectionLabel>
              Meeting Order of Business &amp; Agenda
            </CommunitySectionLabel>
            <ol className="list-inside list-decimal space-y-2 text-sm text-black">
              {agenda.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </ReuseCard>
  );
};

export default MeetingDetailCard;
