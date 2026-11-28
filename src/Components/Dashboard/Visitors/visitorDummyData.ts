import {
  IVisitor,
  IVisitorSummary,
  IVisitorTimelineEvent,
  IVisitorTracking,
} from "@/types";

export const DUMMY_COMMUNITY_NAME = "Phoenix Park Village 1";

export const DUMMY_VISITORS: IVisitor[] = [
  {
    _id: "visitor-5345",
    passId: "5345",
    fullName: "Samia Smith",
    mobile: "+1 876 555 0145",
    category: "GUEST",
    subCategory: "Friend",
    purpose: "Family Visit",
    vehicleModel: "Ford Ranger",
    licensePlate: "2423 GL",
    startAt: "2026-10-02T14:00:00",
    endAt: "2026-10-02T18:00:00",
    status: "ON_SITE",
    gatePasscode: "3256",
    qrPayload: "GEMINI-SECURE|PASS|5345|3256",
  },
  {
    _id: "visitor-5346",
    passId: "5346",
    fullName: "Jhon Smith",
    category: "GUEST",
    subCategory: "Friend",
    purpose: "Social Visit",
    vehicleModel: "Toyota Corolla",
    licensePlate: "5468HG",
    startAt: "2026-10-02T09:00:00",
    endAt: "2026-10-02T17:00:00",
    status: "ON_SITE",
    gatePasscode: "7421",
    qrPayload: "GEMINI-SECURE|PASS|5346|7421",
  },
  {
    _id: "visitor-5347",
    passId: "5347",
    fullName: "Marcus Campbell",
    category: "GUEST",
    subCategory: "Family",
    purpose: "Family Visit",
    vehicleModel: "Ford Ranger",
    licensePlate: "2423 GL",
    startAt: "2026-10-18T14:00:00",
    endAt: "2026-10-18T18:00:00",
    status: "UPCOMING",
    gatePasscode: "1938",
    qrPayload: "GEMINI-SECURE|PASS|5347|1938",
  },
  {
    _id: "visitor-5341",
    passId: "5341",
    fullName: "Will Smith",
    category: "DELIVERY",
    subCategory: "Parcel",
    purpose: "Parcel Delivery",
    vehicleModel: "Ford Ranger",
    licensePlate: "2423 GL",
    startAt: "2026-10-01T14:00:00",
    endAt: "2026-10-01T18:00:00",
    status: "DEPARTED",
    gatePasscode: "5502",
    qrPayload: "GEMINI-SECURE|PASS|5341|5502",
  },
  {
    _id: "visitor-5338",
    passId: "5338",
    fullName: "Sarah Doe",
    category: "GUEST",
    subCategory: "Family",
    purpose: "Family Visit",
    vehicleModel: "Ford Ranger",
    licensePlate: "2423 GL",
    startAt: "2026-09-29T14:00:00",
    endAt: "2026-09-29T18:00:00",
    status: "EXPIRED",
    gatePasscode: "8870",
    qrPayload: "GEMINI-SECURE|PASS|5338|8870",
  },
];

export const DUMMY_VISITOR_SUMMARY: IVisitorSummary = {
  expected: 1,
  onSite: 2,
  departed: 1,
  expired: 1,
};

const DUMMY_TIMELINE_EVENTS: IVisitorTimelineEvent[] = [
  {
    _id: "event-1",
    title: "Gate Pass Created",
    description: "Authorized by Jhon Doe (Lot 125)",
    timeLabel: "10:00 AM",
  },
  {
    _id: "event-2",
    title: "Scanned at Main Boulevard Gate 1",
    description: "Officer: Officer K. Reynolds · Driver ID verified",
    timeLabel: "02:30 PM",
  },
  {
    _id: "event-3",
    title: "Currently on Premises",
    description: "Palm Crescent, Phase 2",
    timeLabel: "Active",
  },
];

export const getDummyVisitor = (id?: string): IVisitor =>
  DUMMY_VISITORS.find((visitor) => visitor._id === id) ?? DUMMY_VISITORS[0];

export const getDummyTracking = (id?: string): IVisitorTracking => ({
  communityName: DUMMY_COMMUNITY_NAME,
  visitor: getDummyVisitor(id),
  events: DUMMY_TIMELINE_EVENTS,
});
