import { CalendarDays, CarFront, Clock, UserCheck } from "lucide-react";
import { LucideIcon } from "lucide-react";
import {
  IVisitorSummary,
  VisitorCategory,
  VisitorListTab,
  VisitorStatus,
} from "@/types";

export const VISITOR_STATUS_META: Record<
  VisitorStatus,
  { label: string; className: string }
> = {
  ON_SITE: { label: "On-Site", className: "bg-[#0d5bff] text-white" },
  UPCOMING: { label: "Upcoming", className: "bg-emerald-600 text-white" },
  DEPARTED: { label: "Departed", className: "bg-violet-600 text-white" },
  EXPIRED: { label: "Expired", className: "bg-slate-500 text-white" },
};

export const VISITOR_CATEGORY_OPTIONS: Array<{
  value: VisitorCategory;
  label: string;
}> = [
  { value: "GUEST", label: "Guest" },
  { value: "DELIVERY", label: "Delivery" },
  { value: "CONTRACTOR", label: "Contractor" },
  { value: "TAXI", label: "Taxi / Ride" },
  { value: "FAMILY", label: "Family" },
  { value: "SERVICE", label: "Service" },
];

export const VISITOR_CATEGORY_LABEL = Object.fromEntries(
  VISITOR_CATEGORY_OPTIONS.map((option) => [option.value, option.label])
) as Record<VisitorCategory, string>;

export const VISITOR_TAB_LABELS: Array<{
  value: VisitorListTab;
  label: string;
}> = [
  { value: "all", label: "All Visitors" },
  { value: "upcoming", label: "Upcoming" },
  { value: "active", label: "Active" },
  { value: "history", label: "History" },
];

export const VISITOR_STAT_CARDS: Array<{
  key: keyof IVisitorSummary;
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
    key: "onSite",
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

export const VISITOR_LIST_LIMIT = 10;
