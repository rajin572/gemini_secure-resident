import { TIncidentPriority, TIncidentStatus } from "@/types";

export const INCIDENT_CLASSIFICATIONS = [
  "Suspicious Person",
  "Suspicious Vehicle",
  "Noise Disturbance",
  "Trespassing",
  "Reckless Driving",
  "Stray Animal",
  "Property Damage",
  "Other Safety Concern",
].map((label) => ({ value: label, label }));

export const INCIDENT_PRIORITIES: TIncidentPriority[] = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

export const INCIDENT_PRIORITY_OPTIONS = INCIDENT_PRIORITIES.map((label) => ({
  value: label,
  label,
}));

export type TIncidentFilter = "All" | "In-Progress" | "Resolved";

export const INCIDENT_FILTERS: TIncidentFilter[] = [
  "All",
  "In-Progress",
  "Resolved",
];

export const INCIDENT_FILTER_TO_STATUS: Record<
  Exclude<TIncidentFilter, "All">,
  TIncidentStatus
> = {
  "In-Progress": "In Progress",
  Resolved: "Completed",
};
