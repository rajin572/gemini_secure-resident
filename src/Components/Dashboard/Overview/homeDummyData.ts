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
  recentActivity: [
    {
      _id: "act-1",
      kind: "VISITOR",
      title: "Visitor Arrived",
      subtitle: "Samia Smith – Ford Ranger (2423 GL)",
      dayLabel: "Today",
      timeLabel: "9:12 AM",
      targetRoute: "/admin/visitors",
    },
    {
      _id: "act-2",
      kind: "AMENITY",
      title: "Amenity Booking Approved",
      subtitle: "Clubhouse Grand Hall & Event Deck – Sat, 18 Oct 2026",
      dayLabel: "Yesterday",
      timeLabel: "4:35 PM",
      targetRoute: "/admin/community",
    },
  ],
};
