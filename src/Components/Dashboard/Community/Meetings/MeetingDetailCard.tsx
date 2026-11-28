import { Video } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { ICommunityMeeting, TRsvpChoice } from "@/types";
import CommunityNavyHeader from "../shared/CommunityNavyHeader";
import CommunitySectionLabel from "../shared/CommunitySectionLabel";
import DocumentTile from "../shared/DocumentTile";
import RsvpOptions from "./RsvpOptions";

interface MeetingDetailCardProps {
  meeting: ICommunityMeeting;
  rsvp: TRsvpChoice;
  onRsvpChange: (choice: TRsvpChoice) => void;
}

const MeetingDetailCard = ({
  meeting,
  rsvp,
  onRsvpChange,
}: MeetingDetailCardProps) => {
  // TODO: wire to the live stream URL once the endpoint exists.
  const handleJoinStream = () => toast.info("Opening live stream...");

  return (
    <ReuseCard className="max-w-4xl overflow-hidden">
      <CommunityNavyHeader className="sm:py-6">
        <p className="text-xs font-semibold text-[#05df72]">
          {meeting.rsvpStatusLabel}
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
          {meeting.title}
        </h2>
        <p className="mt-1 text-sm text-white">{meeting.dateTimeLocation}</p>
      </CommunityNavyHeader>

      <div className="space-y-6 p-5 sm:p-8">
        <div className="flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Video className="size-5 shrink-0 text-[#155dfc]" />
            <div>
              <p className="text-sm font-semibold text-black">
                Hybrid Online Broadcast
              </p>
              <p className="text-xs text-black">{meeting.streamDescription}</p>
            </div>
          </div>
          <Button
            type="button"
            onClick={handleJoinStream}
            className="h-9 shrink-0 rounded-md bg-[#155dfc] px-4 text-xs font-semibold text-white hover:bg-[#0f4fe0]"
          >
            Join Stream
          </Button>
        </div>

        <div className="space-y-3">
          <CommunitySectionLabel>Your Household RSVP</CommunitySectionLabel>
          <RsvpOptions
            counts={meeting.rsvpCounts}
            value={rsvp}
            onChange={onRsvpChange}
          />
        </div>

        <div className="space-y-3">
          <CommunitySectionLabel>
            Meeting Order of Business &amp; Agenda
          </CommunitySectionLabel>
          <ol className="list-inside list-decimal space-y-2 text-sm text-black">
            {meeting.agenda.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>

        <div className="space-y-3">
          <CommunitySectionLabel>Meeting Documents</CommunitySectionLabel>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {meeting.documents.map((doc) => (
              <DocumentTile key={doc._id} name={doc.name} meta={doc.size} />
            ))}
          </div>
        </div>
      </div>
    </ReuseCard>
  );
};

export default MeetingDetailCard;
