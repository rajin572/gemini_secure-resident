import {
  CircleCheck,
  Clock,
  LucideIcon,
  Wrench,
} from "lucide-react";
import {
  IMaintenanceCounts,
  MaintenancePriority,
  MaintenanceStatus,
  MaintenanceTab,
} from "@/types";

export const MAINTENANCE_LIST_LIMIT = 10;

export const MAINTENANCE_STATUS_META: Record<
  MaintenanceStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className: "border-slate-200 bg-slate-100 text-black",
  },
  in_progress: {
    label: "In Progress",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  completed: {
    label: "Completed",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  requires_action: {
    label: "Requires Action",
    className: "border-red-200 bg-red-50 text-red-600",
  },
};

export const MAINTENANCE_TABS: Array<{ value: MaintenanceTab; label: string }> = [
  { value: "all", label: "All Requests" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

export const MAINTENANCE_STAT_CARDS: Array<{
  key: keyof IMaintenanceCounts;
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
    key: "in_progress",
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
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

export const MANAGEMENT_PHONE = "+18765550100";
