import { CalendarDays, CarFront, Clock, UserCheck } from "lucide-react";
import { LucideIcon } from "lucide-react";
import {
  IVisitorCounts,
  VisitorCategory,
  VisitorListTab,
  VisitorStatus,
} from "@/types";

export const VISITOR_STATUS_META: Record<
  VisitorStatus,
  { label: string; className: string }
> = {
  on_site: { label: "On-Site", className: "bg-[#0d5bff] text-white" },
  expected: { label: "Upcoming", className: "bg-emerald-600 text-white" },
  departed: { label: "Departed", className: "bg-violet-600 text-white" },
  expired: { label: "Expired", className: "bg-slate-500 text-white" },
  cancelled: { label: "Cancelled", className: "bg-red-600 text-white" },
};

export const CLOSED_VISITOR_STATUSES: VisitorStatus[] = [
  "departed",
  "expired",
  "cancelled",
];

export const VISITOR_CATEGORY_OPTIONS: Array<{
  value: VisitorCategory;
  label: string;
}> = [
  { value: "guest", label: "Guest" },
  { value: "delivery", label: "Delivery" },
  { value: "contractor", label: "Contractor" },
  { value: "taxi_ride", label: "Taxi / Ride" },
  { value: "family", label: "Family" },
  { value: "service", label: "Service" },
];

export const VISITOR_CATEGORY_LABEL = Object.fromEntries(
  VISITOR_CATEGORY_OPTIONS.map((option) => [option.value, option.label])
) as Record<VisitorCategory, string>;

export const VISITOR_TAB_LABELS: Array<{
  value: VisitorListTab;
  label: string;
  countKey?: keyof IVisitorCounts;
}> = [
  { value: "all", label: "All Visitors" },
  { value: "upcoming", label: "Upcoming", countKey: "upcoming_tab" },
  { value: "active", label: "Active", countKey: "active_tab" },
  { value: "history", label: "History" },
];

export const VISITOR_STAT_CARDS: Array<{
  key: keyof IVisitorCounts;
  label: string;
  icon: LucideIcon;
  iconClassName: string;
}> = [
  {
    key: "expected",
    label: "Expected",
    icon: CalendarDays,
    iconClassName: "bg-teal-50 text-teal-600",
  },
  {
    key: "on_site",
    label: "On-Site",
    icon: CarFront,
    iconClassName: "bg-blue-50 text-blue-600",
  },
  {
    key: "departed",
    label: "Departed",
    icon: UserCheck,
    iconClassName: "bg-violet-50 text-violet-600",
  },
  {
    key: "expired",
    label: "Expired",
    icon: Clock,
    iconClassName: "bg-slate-100 text-black",
  },
];

export const EMPTY_VISITOR_COUNTS: IVisitorCounts = {
  expected: 0,
  on_site: 0,
  departed: 0,
  expired: 0,
  upcoming_tab: 0,
  active_tab: 0,
};

export const VISITOR_LIST_LIMIT = 10;
