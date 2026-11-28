import {
  CircleAlert,
  CircleCheck,
  Clock,
  LucideIcon,
  Wrench,
} from "lucide-react";
import {
  IMaintenanceSummary,
  MaintenancePriority,
  MaintenanceStatus,
  MaintenanceTab,
} from "@/types";

export const MAINTENANCE_LIST_LIMIT = 10;

export const MAINTENANCE_STATUS_META: Record<
  MaintenanceStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pending",
    className: "border-slate-200 bg-slate-100 text-black",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  COMPLETED: {
    label: "Completed",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  REQUIRES_ACTION: {
    label: "Requires Action",
    className: "border-red-200 bg-red-50 text-red-600",
  },
};

export const MAINTENANCE_TABS: Array<{ value: MaintenanceTab; label: string }> = [
  { value: "all", label: "All Requests" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "requires-action", label: "Requires Action" },
];

export const MAINTENANCE_STAT_CARDS: Array<{
  key: keyof IMaintenanceSummary;
  label: string;
  icon: LucideIcon;
  iconClassName: string;
}> = [
  {
    key: "pending",
    label: "Pending",
    icon: Clock,
    iconClassName: "bg-slate-100 text-black",
  },
  {
    key: "inProgress",
    label: "In Progress",
    icon: Wrench,
    iconClassName: "bg-amber-50 text-amber-600",
  },
  {
    key: "completed",
    label: "Completed",
    icon: CircleCheck,
    iconClassName: "bg-emerald-50 text-emerald-600",
  },
  {
    key: "requiresAction",
    label: "Requires Action",
    icon: CircleAlert,
    iconClassName: "bg-red-50 text-red-500",
  },
];

export const MAINTENANCE_CATEGORIES = [
  "Street Lighting",
  "Plumbing",
  "Electrical",
  "Air Conditioning",
  "General Maintenance",
  "Gate & Access Barrier",
  "Landscaping",
  "Security",
];

export const MAINTENANCE_PRIORITY_OPTIONS: Array<{
  value: MaintenancePriority;
  label: string;
}> = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "CRITICAL", label: "Critical" },
];

export const MANAGEMENT_PHONE = "+18765550100";
