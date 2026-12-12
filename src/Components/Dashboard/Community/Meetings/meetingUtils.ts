import dayjs from "dayjs";
import { IMeeting, TMeetingAttendance } from "@/types";
import { formatTimeRange } from "@/utils/dateFormet";

export const MEETING_LIST_LIMIT = 10;

export const ATTENDANCE_OPTIONS: Array<{
  value: TMeetingAttendance;
  label: string;
  countKey: keyof Pick<
    IMeeting,
    "in_person_count" | "proxy_count" | "online_count" | "cancelled_count"
  >;
}> = [
  { value: "in_person", label: "In Person", countKey: "in_person_count" },
  { value: "proxy", label: "Attend by Proxy", countKey: "proxy_count" },
  { value: "online", label: "Online", countKey: "online_count" },
  { value: "cancelled", label: "Cannot Attend", countKey: "cancelled_count" },
];

export const getAttendanceLabel = (value: TMeetingAttendance) =>
  ATTENDANCE_OPTIONS.find((option) => option.value === value)?.label ?? value;

export const isMeetingPast = (meeting: IMeeting) =>
  dayjs(meeting.meeting_date).isBefore(dayjs().startOf("day"));

export const getMeetingShortLabel = (meeting: IMeeting) =>
  `${meeting.meeting_classification} · ${dayjs(meeting.meeting_date).format("D MMM YYYY")}`;

export const getMeetingDateTimeLocation = (meeting: IMeeting) =>
  [
    dayjs(meeting.meeting_date).format("dddd, D MMM YYYY"),
    formatTimeRange(meeting.meeting_start, meeting.meeting_end),
    meeting.location,
  ]
    .filter(Boolean)
    .join(" · ");

export const getMeetingRsvpLabel = (meeting: IMeeting) => {
  if (meeting.has_responded) return "RSVP Submitted";
  if (isMeetingPast(meeting)) return "Meeting Ended";
  return "RSVP Pending";
};
