import { IResidentHomeOverviewData } from "@/types";

export const DUMMY_RESIDENT_HOME_OVERVIEW: IResidentHomeOverviewData = {
  residentName: "Jhon Doe",
  lotLabel: "Lot 125",
  communityName: "Phoenix Park Village 1",
  phaseLabel: "Phase 1",
  dues: {
    currency: "JMD",
    amount: "$125.00",
    dueDateLabel: "Due 31 Oct 2026",
  },
  support: {
    headline: "24/7 Support",
    subtitle: "Police, Ambulance & Officers.",
  },
  notice: {
    _id: "notice-1",
    title: "Water Supply Interruption",
    summary: "Click To View Full Notice",
    fullMessage:
      "Scheduled water main valve maintenance will take place on Wednesday from 9:00 AM to 2:00 PM across Phase 1 and Phase 2. Residents are advised to store sufficient water ahead of the window. Normal pressure will resume immediately after testing.",
    postedAt: "18 Oct 2026 · 10:30 AM",
    postedBy: "Phoenix Park Management",
  },
};
