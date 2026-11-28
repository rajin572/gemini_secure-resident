import {
  CarFront,
  CircleHelp,
  LucideIcon,
  Settings,
  ShieldAlert,
  Users,
  Wrench,
} from "lucide-react";
import { DisplayCurrency, IResidentProfile, PanicHoldSeconds } from "@/types";

export const FAMILY_RELATIONS = [
  "Spouse",
  "Son",
  "Daughter",
  "Child",
  "Father",
  "Mother",
  "Sibling",
  "Other",
];

export const CONTACT_RELATIONS = [...FAMILY_RELATIONS, "Friend"];

export const VEHICLE_TYPES = [
  "SUV",
  "Sedan",
  "Hatchback",
  "Pickup Truck",
  "Van",
  "Motorcycle",
];

export const VEHICLE_COLORS = [
  "Silver",
  "Black",
  "White",
  "Grey",
  "Blue",
  "Red",
  "Green",
];

export const PHASE_OPTIONS = ["Phase 1", "Phase 2", "Phase 3", "Phase 4"];

export const PANIC_HOLD_OPTIONS: Array<{ value: PanicHoldSeconds; label: string }> = [
  { value: 1.5, label: "1.5s" },
  { value: 2.5, label: "2.5s" },
  { value: 3.5, label: "3.5s" },
  { value: 5, label: "5s" },
];

export const CURRENCY_OPTIONS: Array<{ value: DisplayCurrency; label: string }> = [
  { value: "JMD", label: "JMD" },
  { value: "USD", label: "USD" },
];

export interface IProfileQuickAction {
  key: string;
  title: string;
  route: string;
  icon: LucideIcon;
  iconClassName: string;
  getSubtitle: (profile: IResidentProfile) => string;
}

export const PROFILE_QUICK_ACTIONS: IProfileQuickAction[] = [
  {
    key: "household",
    title: "Household Members",
    route: "/admin/profile/household",
    icon: Users,
    iconClassName: "bg-blue-50 text-blue-600",
    getSubtitle: (profile) => `${profile.householdCount} registered members`,
  },
  {
    key: "vehicles",
    title: "My Vehicles",
    route: "/admin/profile/vehicles",
    icon: CarFront,
    iconClassName: "bg-indigo-50 text-indigo-600",
    getSubtitle: (profile) => `${profile.vehicleCount} registered vehicles`,
  },
  {
    key: "emergency",
    title: "Emergency Contacts",
    route: "/admin/profile/emergency-contacts",
    icon: ShieldAlert,
    iconClassName: "bg-red-50 text-red-600",
    getSubtitle: (profile) => `${profile.emergencyContactCount} notified contacts`,
  },
  {
    key: "maintenance",
    title: "Maintenance",
    route: "/admin/maintenance",
    icon: Wrench,
    iconClassName: "bg-emerald-50 text-emerald-600",
    getSubtitle: () => "Report & track estate issues",
  },
  {
    key: "settings",
    title: "Settings",
    route: "/admin/profile/settings",
    icon: Settings,
    iconClassName: "bg-slate-100 text-black",
    getSubtitle: () => "Currency: JMD · Face ID",
  },
  {
    key: "help",
    title: "Get Help",
    route: "/admin/profile/help",
    icon: CircleHelp,
    iconClassName: "bg-amber-50 text-amber-500",
    getSubtitle: () => "Gatehouse, Police 119 & FAQ",
  },
];
