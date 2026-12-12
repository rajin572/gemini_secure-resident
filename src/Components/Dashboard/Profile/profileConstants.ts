import {
  CarFront,
  CircleHelp,
  LucideIcon,
  Settings,
  ShieldAlert,
  Users,
  Wrench,
} from "lucide-react";
import { IHelpContact, PanicHoldSeconds } from "@/types";
import { PANIC_HOLD_VALUES } from "@/utils/panicHoldSetting";
import { pluralize } from "./profileUtils";

export const FAMILY_RELATIONS = [
  "Spouse",
  "Son",
  "Daughter",
  "Child",
  "Father",
  "Mother",
  "Sibling",
  "Relative",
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

export const PHASE_OPTIONS = ["Phase 1", "Phase 2", "Phase 3", "Phase 4", "Phase 5"];

export const PANIC_HOLD_OPTIONS: Array<{ value: PanicHoldSeconds; label: string }> =
  PANIC_HOLD_VALUES.map((value) => ({ value, label: `${value}s` }));

export const HELP_CONTACTS: IHelpContact[] = [
  {
    id: "help-gate",
    title: "Main Gate Security Desk",
    description: "24/7 Gatehouse Intercom & Guard Dispatch",
    phone: "+18765550101",
    actionLabel: "Call Now",
    tone: "primary",
  },
  {
    id: "help-police",
    title: "Greater Portmore Police Station",
    description: "Jamaica Constabulary Force (JCF)",
    phone: "119",
    actionLabel: "Call 119",
    tone: "danger",
  },
  {
    id: "help-office",
    title: "Community Property Office",
    description: "Mon–Fri 8:30 AM – 4:30 PM",
    phone: "+18765550102",
    actionLabel: "Call Now",
    tone: "dark",
  },
];

export interface IQuickActionContext {
  householdCount: number;
  vehicleCount: number;
  emergencyContactCount: number;
  panicHoldSeconds: PanicHoldSeconds;
}

export interface IProfileQuickAction {
  key: string;
  title: string;
  route: string;
  icon: LucideIcon;
  iconClassName: string;
  getSubtitle: (context: IQuickActionContext) => string;
}

export const PROFILE_QUICK_ACTIONS: IProfileQuickAction[] = [
  {
    key: "household",
    title: "Household Members",
    route: "/admin/profile/household",
    icon: Users,
    iconClassName: "bg-blue-50 text-blue-600",
    getSubtitle: ({ householdCount }) =>
      pluralize(householdCount, "registered member"),
  },
  {
    key: "vehicles",
    title: "My Vehicles",
    route: "/admin/profile/vehicles",
    icon: CarFront,
    iconClassName: "bg-indigo-50 text-indigo-600",
    getSubtitle: ({ vehicleCount }) => pluralize(vehicleCount, "registered vehicle"),
  },
  {
    key: "emergency",
    title: "Emergency Contacts",
    route: "/admin/profile/emergency-contacts",
    icon: ShieldAlert,
    iconClassName: "bg-red-50 text-red-600",
    getSubtitle: ({ emergencyContactCount }) =>
      pluralize(emergencyContactCount, "notified contact"),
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
    getSubtitle: ({ panicHoldSeconds }) => `Panic hold: ${panicHoldSeconds}s`,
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
