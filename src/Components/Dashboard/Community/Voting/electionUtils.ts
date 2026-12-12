import dayjs from "dayjs";
import { IElectionListItem, TElectionStatus } from "@/types";

export const ELECTION_LIST_LIMIT = 9;

type TTagTheme = "success" | "error" | "warning" | "blue" | "purple" | "orange";

export const ELECTION_STATUS_META: Record<
  TElectionStatus,
  { label: string; theme: TTagTheme; textClassName: string }
> = {
  upcoming: { label: "Upcoming", theme: "purple", textClassName: "text-[#7c3aed]" },
  nomination: {
    label: "Nominations Open",
    theme: "orange",
    textClassName: "text-[#ea580c]",
  },
  voting_open: {
    label: "Voting Open",
    theme: "success",
    textClassName: "text-[#00a86b]",
  },
  voting_closed: {
    label: "Voting Closed",
    theme: "error",
    textClassName: "text-[#e7000b]",
  },
  complete: { label: "Completed", theme: "blue", textClassName: "text-[#155dfc]" },
};

export const getElectionStatus = (status: string): TElectionStatus => {
  const value = status.toLowerCase();
  if (value.startsWith("complete")) return "complete";
  if (value in ELECTION_STATUS_META) return value as TElectionStatus;
  return "upcoming";
};

export const getElectionStatusMeta = (status: string) =>
  ELECTION_STATUS_META[getElectionStatus(status)];

// Voting dates are calendar days sent as UTC midnight; read the date part only
// so a resident west of UTC does not see the previous day.
const toDay = (value: string) => dayjs(value.slice(0, 10));

export const formatElectionDate = (value: string) =>
  toDay(value).format("D MMM YYYY");

export const formatVotingPeriod = (start: string, end: string) =>
  `${formatElectionDate(start)} – ${formatElectionDate(end)}`;

export const getElectionTimingNote = (
  status: string,
  start: string,
  end: string
) => {
  switch (getElectionStatus(status)) {
    case "upcoming":
      return `Voting opens ${formatElectionDate(start)}`;
    case "nomination":
      return "Nominations are open";
    case "voting_open": {
      const days = toDay(end).diff(dayjs().startOf("day"), "day");
      if (days <= 0) return "Closes today";
      return `Closes in ${days} day${days === 1 ? "" : "s"}`;
    }
    case "voting_closed":
      return "Voting has closed";
    default:
      return "Election completed";
  }
};

export const canViewElectionResults = (status: string, published: boolean) =>
  getElectionStatus(status) === "complete" && published;

const FEATURED_ORDER: TElectionStatus[] = [
  "voting_open",
  "nomination",
  "upcoming",
  "voting_closed",
  "complete",
];

export const pickFeaturedElection = (elections: IElectionListItem[]) =>
  FEATURED_ORDER.map((status) =>
    elections.find((item) => getElectionStatus(item.status) === status)
  ).find(Boolean);
