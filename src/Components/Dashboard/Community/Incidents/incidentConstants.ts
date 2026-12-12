import { TIncidentPriority, TIncidentStatus, TIncidentTab } from "@/types";

export const INCIDENT_LIST_LIMIT = 10;

export const INCIDENT_CLASSIFICATIONS = [
  "Suspicious Person",
  "Suspicious Vehicle",
  "Noise Disturbance",
  "Trespassing",
  "Reckless Driving",
  "Stray Animal",
  "Property Damage",
  "Street Lighting",
  "Other Safety Concern",
].map((label) => ({ value: label, label }));

export const INCIDENT_PRIORITY_OPTIONS: Array<{
  value: TIncidentPriority;
  label: string;
}> = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

export const INCIDENT_TABS: Array<{ value: TIncidentTab; label: string }> = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

export const INCIDENT_STATUS_META: Record<
  TIncidentStatus,
  { label: string; className: string; headerClassName: string }
> = {
  pending: {
    label: "Pending",
    className: "bg-slate-100 text-black",
    headerClassName: "bg-white text-black",
  },
  in_progress: {
    label: "In Progress",
    className: "bg-amber-50 text-[#c2410c]",
    headerClassName: "bg-[#fdc700] text-black",
  },
  completed: {
    label: "Completed",
    className: "bg-emerald-50 text-[#009966]",
    headerClassName: "bg-[#05df72] text-black",
  },
};

export const getIncidentStatus = (status: string): TIncidentStatus =>
  status in INCIDENT_STATUS_META ? (status as TIncidentStatus) : "pending";

export const getIncidentPriorityLabel = (category: string) =>
  INCIDENT_PRIORITY_OPTIONS.find((option) => option.value === category)?.label ??
  category;

export const formatIncidentCode = (id: number) => `#${id}`;
