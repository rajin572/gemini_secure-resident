import { IResidentNotification } from "@/types";

export const DUMMY_RESIDENT_NOTIFICATIONS: IResidentNotification[] = [
  {
    _id: "notif-1",
    category: "SECURITY",
    title: "Gate Security Update",
    description:
      "Additional patrols will be conducted tonight from 8:00 PM to 12:00 AM.",
    timestampLabel: "9:12 AM",
    isUnread: true,
  },
  {
    _id: "notif-2",
    category: "VISITOR",
    title: "Visitor Arrived",
    description:
      "Jhon Smith – Toyota Corolla (5468HG) checked in at Main Boulevard Gate 1.",
    timestampLabel: "11:00 AM",
    isUnread: true,
  },
  {
    _id: "notif-3",
    category: "AMENITY",
    title: "Amenity Booking Approved",
    description:
      "Clubhouse Grand Hall & Event Deck – 18 Oct 2026 confirmed.",
    timestampLabel: "Yesterday",
    isUnread: true,
  },
  {
    _id: "notif-4",
    category: "NOTICE",
    title: "New Notice Posted",
    description:
      "Water Supply Interruption scheduled by Community Admin.",
    timestampLabel: "Yesterday",
    isUnread: true,
  },
  {
    _id: "notif-5",
    category: "DUES",
    title: "Payment Reminder",
    description:
      "Your Community Dues are due on 31 Oct 2026. Keep your account up to date.",
    timestampLabel: "Yesterday",
    isUnread: true,
  },
];
