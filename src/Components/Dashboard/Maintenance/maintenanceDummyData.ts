import { IMaintenanceSummary, IMaintenanceTicket } from "@/types";

const COMMUNITY = "Phoenix Park Village 1";

export const DUMMY_MAINTENANCE_SUMMARY: IMaintenanceSummary = {
  pending: 1,
  inProgress: 2,
  completed: 1,
  requiresAction: 1,
};

export const DUMMY_MAINTENANCE_TICKETS: IMaintenanceTicket[] = [
  {
    _id: "mt-8740",
    ticketCode: "MT-8740",
    title: "RFID Sensor Delay At Phase 2 Exit Arm",
    category: "Gate & Access Barrier",
    location: `Phase 2 Exit Arm · ${COMMUNITY}`,
    communityName: COMMUNITY,
    description:
      "Exit barrier sensor takes 4–5 seconds to read windshield RFID decals during evening hours.",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    reportedAt: "2026-08-14T08:10:00",
    timeline: [
      {
        _id: "mt-8740-1",
        title: "Ticket Created",
        description: "Reported by resident.",
        actor: "Marcus Campbell",
        occurredAt: "2026-08-14T08:10:00",
      },
      {
        _id: "mt-8740-2",
        title: "Calibrating Reader",
        description: "Antenna angle adjusted and optic sensor cleaned.",
        actor: "GEMINI SECURE Tech",
        occurredAt: "2026-08-15T11:00:00",
      },
      {
        _id: "mt-8740-3",
        title: "Issue Resolved & Tested",
        description: "100% read rate restored on both lanes.",
        actor: "Estate Office",
        occurredAt: "2026-08-15T15:20:00",
      },
    ],
  },
  {
    _id: "mt-8752",
    ticketCode: "MT-8752",
    title: "Leaking Kitchen Tap",
    category: "Plumbing",
    location: "Lot 125 · Kitchen",
    communityName: COMMUNITY,
    description: "The kitchen tap keeps dripping even when fully closed.",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    reportedAt: "2026-10-02T22:24:00",
    timeline: [
      {
        _id: "mt-8752-1",
        title: "Ticket Created",
        description: "Reported by resident.",
        actor: "Jhon Doe",
        occurredAt: "2026-10-02T22:24:00",
      },
    ],
  },
  {
    _id: "mt-8748",
    ticketCode: "MT-8748",
    title: "Street Light Not Working",
    category: "Electrical",
    location: "Lot 125 · Palm Crescent",
    communityName: COMMUNITY,
    description: "Street light near lot 142 has been dark for several nights.",
    status: "COMPLETED",
    priority: "LOW",
    reportedAt: "2026-10-02T22:24:00",
    timeline: [
      {
        _id: "mt-8748-1",
        title: "Ticket Created",
        description: "Reported by resident.",
        actor: "Jhon Doe",
        occurredAt: "2026-10-02T22:24:00",
      },
    ],
  },
  {
    _id: "mt-8745",
    ticketCode: "MT-8745",
    title: "Pothole in Road",
    category: "General Maintenance",
    location: "Lot 125 · Orchid Way",
    communityName: COMMUNITY,
    description: "A large pothole has formed near the Orchid Way junction.",
    status: "REQUIRES_ACTION",
    priority: "HIGH",
    reportedAt: "2026-10-02T22:24:00",
    timeline: [
      {
        _id: "mt-8745-1",
        title: "Ticket Created",
        description: "Reported by resident.",
        actor: "Jhon Doe",
        occurredAt: "2026-10-02T22:24:00",
      },
    ],
  },
  {
    _id: "mt-8741",
    ticketCode: "MT-8741",
    title: "AC Not Cooling",
    category: "Air Conditioning",
    location: "Lot 125 · Study",
    communityName: COMMUNITY,
    description: "The study air conditioner runs but does not cool the room.",
    status: "PENDING",
    priority: "MEDIUM",
    reportedAt: "2026-10-02T22:24:00",
    timeline: [
      {
        _id: "mt-8741-1",
        title: "Ticket Created",
        description: "Reported by resident.",
        actor: "Jhon Doe",
        occurredAt: "2026-10-02T22:24:00",
      },
    ],
  },
];

export const getDummyTicket = (ticketCode?: string): IMaintenanceTicket =>
  DUMMY_MAINTENANCE_TICKETS.find((ticket) => ticket.ticketCode === ticketCode) ??
  DUMMY_MAINTENANCE_TICKETS[0];
