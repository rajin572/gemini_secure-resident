import { AllImages } from "@/assets/AllImages";
import {
  IAmenityBooking,
  IAmenityItem,
  ICommunityBylawDoc,
  ICommunityHubSummary,
  ICommunityIncidentItem,
  ICommunityMeeting,
  ICommunityNoticeItem,
  IElectionSummary,
  ISavedPaymentCard,
} from "@/types";

export const DUMMY_COMMUNITY_SUMMARY: ICommunityHubSummary = {
  ballotCount: 1,
  noticesCount: 3,
  incidentsCount: 2,
  meetingsCount: 2,
  bylawsCount: 4,
  lotLabel: "Lot 125",
};

const DEFAULT_SLOTS = [
  {
    _id: "slot-morning",
    label: "Morning Slot",
    timeRange: "9:00 AM – 1:00 PM",
    durationLabel: "4 Hours Duration",
    status: "Available" as const,
  },
  {
    _id: "slot-afternoon",
    label: "Afternoon Slot",
    timeRange: "1:30 PM – 5:30 PM",
    durationLabel: "4 Hours Duration",
    status: "Available" as const,
  },
  {
    _id: "slot-evening",
    label: "Evening Slot",
    timeRange: "6:00 PM – 10:00 PM",
    durationLabel: "4 Hours Duration",
    status: "Booked" as const,
  },
];

export const DUMMY_AMENITIES: IAmenityItem[] = [
  {
    _id: "amenity-1",
    name: "Clubhouse Grand Hall & Event Deck",
    imageLabel: "Clubhouse Grand Hall",
    image: AllImages.amenityClubhouse,
    location: "Phoenix Park Village 1, Central Commons Pavilion",
    description:
      "A modern clubhouse with indoor and outdoor seating, perfect for private events, family gatherings and community activities.",
    capacity: 80,
    feeLabel: "JMD $10,000",
    feeAmount: 10000,
    bondAmount: 10000,
    operatingHours: "9:00 AM – 10:00 PM",
    operatingSubtext:
      "Monday – Sunday · Standard 4-hour slots · Bookings open up to 30 days in advance",
    providedOnSite: [
      "80 Banquet Chairs & 10 Round Tables",
      "High-Definition PA & Bluetooth Speakers",
      "Food Prep Kitchenette & Large Refrigerator",
      "Covered Open-Air Veranda Access",
      "Dedicated Commercial Prep Counter",
      "Full Climate Control & Inverter AC",
    ],
    rulesAndBylaws: [
      "Music and amplified sound must conclude strictly by 10:00 PM (Quiet Hours bylaw)",
      "No open flames or indoor pyrotechnics allowed",
      "Decorations must use non-damaging adhesive strips (no nails/staples)",
      "Full JMD $10,000 fee/deposit refundable upon post-event Community inspection",
      "Maximum venue capacity strictly observed at 80 persons",
    ],
    slots: DEFAULT_SLOTS,
  },
  {
    _id: "amenity-2",
    name: "Skyline Rooftop Lounge",
    imageLabel: "Skyline Rooftop Lounge",
    image: AllImages.amenityRooftop,
    location: "Phoenix Park Village 1, East Tower Rooftop",
    description:
      "Elevated open-air rooftop lounge overlooking the estate commons, suited for receptions and evening socials.",
    capacity: 90,
    feeLabel: "JMD $15,000",
    feeAmount: 15000,
    bondAmount: 10000,
    operatingHours: "9:00 AM – 10:00 PM",
    operatingSubtext:
      "Monday – Sunday · Standard 4-hour slots · Bookings open up to 30 days in advance",
    providedOnSite: [
      "Modular Outdoor Lounge Seating",
      "Ambient Perimeter Lighting",
      "Serving Bar Counter & Ice Chests",
      "Glass Safety Windscreens",
    ],
    rulesAndBylaws: [
      "Amplified audio capped at 65 dB after 9:00 PM",
      "No glassware permitted near terrace edge",
      "Refundable security bond returned within 48 hours of inspection",
    ],
    slots: DEFAULT_SLOTS,
  },
  {
    _id: "amenity-3",
    name: "Childs Playground",
    imageLabel: "Family Park Zone",
    image: AllImages.amenityPlayground,
    location: "Phoenix Park Village 1, Phase 1 Family Park",
    description:
      "Fenced rubber-turf children play park with shaded parent benches and supervised gate access.",
    capacity: 50,
    feeLabel: "Free for Residents",
    feeAmount: 0,
    bondAmount: 0,
    operatingHours: "7:00 AM – 7:00 PM",
    operatingSubtext:
      "Daily · 4-hour private playdate reservations available",
    providedOnSite: [
      "Shaded Pergola Parent Seating",
      "Rubberized Safety Turf",
      "Drinking Water Fountain",
      "CCTV & Keycard Gate Perimeter",
    ],
    rulesAndBylaws: [
      "Children under 10 must be accompanied by an adult resident",
      "No pets inside fenced play turf area",
    ],
    slots: DEFAULT_SLOTS,
  },
  {
    _id: "amenity-4",
    name: "GYM Centre",
    imageLabel: "Resident Fitness Studio",
    image: AllImages.amenityGym,
    location: "Phoenix Park Village 1, Clubhouse Lower Wing",
    description:
      "Air-conditioned resident fitness studio with cardio stations, free weights, and biometric keycard entry.",
    capacity: 20,
    feeLabel: "Free for Residents",
    feeAmount: 0,
    bondAmount: 0,
    operatingHours: "5:00 AM – 10:00 PM",
    operatingSubtext: "Daily · Biometric resident access & 4-hour group slots",
    providedOnSite: [
      "Commercial Treadmills & Ellipticals",
      "Free Weight Dumbbells & Squat Rack",
      "Sanitizing Wipes & Towel Station",
      "Inverter Air Conditioning",
    ],
    rulesAndBylaws: [
      "Proper athletic footwear required at all times",
      "Wipe down equipment after use",
    ],
    slots: DEFAULT_SLOTS,
  },
  {
    _id: "amenity-5",
    name: "Tennis Court",
    imageLabel: "East Tennis Court",
    image: AllImages.amenityTennis,
    location: "Phoenix Park Village 1, East Recreation Grounds",
    description:
      "Floodlit hard-surface regulation tennis court with perimeter netting and spectator bench.",
    capacity: 12,
    feeLabel: "JMD $8,000",
    feeAmount: 8000,
    bondAmount: 5000,
    operatingHours: "6:00 AM – 9:30 PM",
    operatingSubtext: "Daily · Floodlight pass included with evening reservations",
    providedOnSite: [
      "Regulation Hard-Court Surface",
      "LED Floodlight Tower Access",
      "Shaded Player & Spectator Benches",
    ],
    rulesAndBylaws: [
      "Non-marking tennis court shoes only",
      "Maximum 4 guests per resident reservation",
    ],
    slots: DEFAULT_SLOTS,
  },
  {
    _id: "amenity-6",
    name: "BBQ Area",
    imageLabel: "Central BBQ Pavilion",
    image: AllImages.amenityBbq,
    location: "Phoenix Park Village 1, Central Garden Lawns",
    description:
      "Covered outdoor grill pavilion with picnic tables, prep sink, and waste receptacles.",
    capacity: 30,
    feeLabel: "Free for Residents",
    feeAmount: 0,
    bondAmount: 0,
    operatingHours: "9:00 AM – 9:00 PM",
    operatingSubtext: "Daily · Charcoal or propane grills must be cleaned after use",
    providedOnSite: [
      "Stainless Steel Built-in Grill Island",
      "4 Shaded Picnic Tables",
      "Prep Sink & Running Water",
    ],
    rulesAndBylaws: [
      "Extinguish all coals completely before departure",
      "Dispose of trash in sealed bins provided",
    ],
    slots: DEFAULT_SLOTS,
  },
];

export const DUMMY_AMENITY_BOOKINGS: IAmenityBooking[] = [
  {
    _id: "booking-1",
    accessCode: "AMN-4920",
    amenityId: "amenity-1",
    amenityName: "Clubhouse Grand Hall & Event Deck",
    location: "Phoenix Park Village 1, Central Commons Pavilion",
    eventTitle: "Joe's Birthday Party",
    dateLabel: "Sat, 18 Oct 2026",
    isoDate: "2026-10-18",
    timeLabel: "2:00 PM – 6:00 PM",
    guestsCount: 80,
    rentalCharge: 10000,
    securityBond: 10000,
    totalPaid: 20000,
    status: "Upcoming",
  },
  {
    _id: "booking-2",
    accessCode: "AMN-1182",
    amenityId: "amenity-2",
    amenityName: "Skyline Rooftop Lounge",
    location: "Phoenix Park Village 1, East Tower Rooftop",
    eventTitle: "Community Brunch Mixer",
    dateLabel: "Sat, 10 Oct 2026",
    isoDate: "2026-10-10",
    timeLabel: "9:00 AM – 1:00 PM",
    guestsCount: 45,
    rentalCharge: 15000,
    securityBond: 10000,
    totalPaid: 25000,
    status: "Cancelled",
  },
  {
    _id: "booking-3",
    accessCode: "AMN-3029",
    amenityId: "amenity-3",
    amenityName: "Childs Playground",
    location: "Phoenix Park Village 1, Phase 1 Family Park",
    eventTitle: "Weekend Playdate",
    dateLabel: "Fri, 9 Oct 2026",
    isoDate: "2026-10-09",
    timeLabel: "9:00 AM – 1:00 PM",
    guestsCount: 20,
    rentalCharge: 0,
    securityBond: 0,
    totalPaid: 0,
    status: "Completed",
  },
];

export const DUMMY_SAVED_CARDS: ISavedPaymentCard[] = [
  {
    _id: "card-1",
    brandName: "NCB KeyCard Gold",
    last4: "6486",
    expiry: "12/28",
  },
  {
    _id: "card-2",
    brandName: "Scotia Master",
    last4: "5654",
    expiry: "12/28",
  },
];

export const DUMMY_NOTICES: ICommunityNoticeItem[] = [
  {
    _id: "notice-1",
    category: "Maintenance",
    isImportant: true,
    title: "Water Supply Interruption",
    summary:
      "Temporary water supply interruption in Phoenix Park Village 1 from 8:00 AM to 4:00 PM to facilitate scheduled maintenance.",
    publishedLabel: "16 Oct 2026, 10:30 AM",
    authorLabel: "By Community Admin",
    greeting: "Dear Residents,",
    paragraphs: [
      "Please be advised that there will be a temporary interruption to the water supply in Phoenix Park Village 1 on Saturday, 18 October 2026, from 8:00 AM to 4:00 PM to facilitate scheduled maintenance by the utility provider.",
      "We recommend that you store adequate water for your household needs during this period. Normal supply is expected to resume by 4:00 PM.",
    ],
    closing: "Thank you for your understanding.\nCommunity Management Team",
    dateLabel: "Saturday, 18 Oct 2026",
    timeLabel: "8:00 AM – 4:00 PM",
    areasAffected: "All units of Phoenix Park Village 1",
    reason:
      "Scheduled maintenance and system upgrade by the management's service provider.",
    attachmentName: "Water_Supply_Notices.pdf",
    attachmentSize: "324 KB · Click to download",
  },
  {
    _id: "notice-2",
    category: "Utility",
    isImportant: true,
    title: "Scheduled JPS Power Maintenance & Backup Generator Notice",
    summary:
      "Jamaica Public Service (JPS) has scheduled grid maintenance from 9:00 AM to 3:00 PM affecting Greater Portmore sectors.",
    publishedLabel: "16 Oct 2026, 10:30 AM",
    authorLabel: "By Community Admin",
    greeting: "Dear Residents,",
    paragraphs: [
      "Jamaica Public Service (JPS) has scheduled grid maintenance from 9:00 AM to 3:00 PM affecting Greater Portmore sectors.",
      "Gatehouse backup generators and RFID barrier systems will remain fully operational throughout the maintenance window.",
    ],
    closing: "Thank you for your cooperation.\nCommunity Management Team",
    dateLabel: "Tuesday, 20 Oct 2026",
    timeLabel: "9:00 AM – 3:00 PM",
    areasAffected: "Phase 1 & Phase 2 feeders",
    reason: "Utility pole & transformer preventive servicing by JPS.",
    attachmentName: "JPS_Maintenance_Schedule.pdf",
    attachmentSize: "218 KB · Click to download",
  },
  {
    _id: "notice-3",
    category: "Security",
    isImportant: false,
    title: "Perimeter Security Patrol Upgrade – Drone & Night Checkpoints",
    summary:
      "In collaboration with Marksman Guard Services, nightly scheduled perimeter sweeps with infrared thermal monitoring will commence.",
    publishedLabel: "10 Oct 2026, 10:30 AM",
    authorLabel: "By Security Operations",
    greeting: "Dear Residents,",
    paragraphs: [
      "In collaboration with Marksman Guard Services, nightly scheduled perimeter sweeps with infrared thermal monitoring will commence across all outer walls.",
      "Resident privacy protocols remain strictly enforced; cameras remain directed exclusively along perimeter fence lines.",
    ],
    closing: "Stay safe,\nPhoenix Park Security Committee",
    dateLabel: "Effective 12 Oct 2026",
    timeLabel: "10:00 PM – 5:00 AM Nightly",
    areasAffected: "Estate Perimeter Fence & Gatehouse Sectors",
    reason: "Enhanced community perimeter deterrence initiative.",
  },
];

export const DUMMY_ELECTION: IElectionSummary = {
  _id: "elec-2026",
  title: "Board of Directors Election 2026",
  subtitle: "2026–2028 Executive Community Committee Election",
  votingPeriod: "15 Oct 2026 – 25 Oct 2026",
  closesInLabel: "Closes in 7 days",
  endsAtLabel: "Voting ends Sun, 20 Oct 2026 at 11:59 PM",
  openPositionsCount: 3,
  totalCandidatesCount: 6,
  electionType: "Electronic (e-Voting)",
  eligibilityLabel: "1 Vote Per Household Lot",
  eligibleHouseholds: 512,
  totalVotesCast: 428,
  turnoutPercent: 83.5,
  positions: [
    {
      _id: "pos-chair",
      title: "POSITION: COMMUNITY CHAIRMAN",
      description:
        "Leads the Executive Committee, represents PPV1 with St. Catherine Municipal Corp, oversees security operations.",
      candidates: [
        {
          _id: "cand-1",
          name: "Claudette Sterling, J.P.",
          lotAddress: "Lot 78, Poinciana Drive",
          highlights: [
            "Solar perimeter lighting",
            "Enhanced gate security",
            "Transparent monthly dues reporting",
          ],
          bioQuote:
            "“Serving on the legal oversight committee since 2022. Committed to complete gate perimeter fencing, speed bumps, and quarterly transparent financial audits.”",
          votesCount: 254,
        },
        {
          _id: "cand-2",
          name: "Marcus Reynolds, M.D.",
          lotAddress: "Lot 45, Coral Ridge Avenue",
          highlights: [
            "Solar perimeter lighting",
            "Enhanced gate security",
            "Transparent monthly dues reporting",
          ],
          bioQuote:
            "“Elected board member since 2021. Advocating for health and wellness programs, community fitness events, and improved emergency response services.”",
          votesCount: 174,
        },
      ],
    },
    {
      _id: "pos-treasurer",
      title: "POSITION: TREASURER",
      description:
        "Oversees community financial collections, accounting, emergency reserve funds, and budget audits.",
      candidates: [
        {
          _id: "cand-3",
          name: "Sherona McFarlane, FCA",
          lotAddress: "Lot 112, Palm Crescent",
          highlights: [
            "Automated online billing receipts",
            "JMD/USD stable reserve management",
            "Hardship late-fee forgiveness review",
          ],
          bioQuote:
            "“12 years corporate treasury experience. Proposes automatic online billing receipts, JMD/USD stable reserves, and 0% late fee forgiveness programs for verified hardship cases.”",
          votesCount: 268,
        },
        {
          _id: "cand-4",
          name: "Donovan Campbell, CPA",
          lotAddress: "Lot 31, Orchid Way",
          highlights: [
            "Quarterly open-ledger statements",
            "Solar cost-reduction initiative",
            "Vendor tender transparency",
          ],
          bioQuote:
            "“Chartered accountant focused on competitive vendor bidding and reducing common-area electricity costs via solar battery storage.”",
          votesCount: 160,
        },
      ],
    },
    {
      _id: "pos-secretary",
      title: "POSITION: SECRETARY",
      description:
        "Maintains official estate minutes, bylaws registry, resident notices, and AGM records.",
      candidates: [
        {
          _id: "cand-5",
          name: "Keisha Morgan, LL.B.",
          lotAddress: "Lot 19, Hibiscus Lane",
          highlights: [
            "Digital bylaws & covenant portal",
            "48-hour AGM minute publishing",
            "Streamlined resident correspondence",
          ],
          bioQuote:
            "“Attorney-at-law dedicated to clear governance records, resident privacy compliance, and accessible digital notice distribution.”",
          votesCount: 254,
        },
        {
          _id: "cand-6",
          name: "Andre Thomas, M.Sc.",
          lotAddress: "Lot 204, Cedar Grove",
          highlights: [
            "Hybrid town hall broadcasts",
            "Neighborhood watch coordination",
            "Digital archive modernization",
          ],
          bioQuote:
            "“Systems analyst advocating for seamless hybrid resident meetings and structured digital document repositories.”",
          votesCount: 174,
        },
      ],
    },
  ],
  documents: [
    { _id: "ed-1", name: "Election_Result_2026_Preview.pdf", size: "1.6 MB" },
    { _id: "ed-2", name: "Voting_Rules.pdf", size: "1.6 MB" },
  ],
};

export const DUMMY_INCIDENTS: ICommunityIncidentItem[] = [
  {
    _id: "inc-2",
    code: "#INC-2",
    title: "High Decibel Sound System After Curfew",
    location: "Palm Crescent opposite Lot 178 · Today · 10:58 AM",
    timestampLabel: "Today · 10:58 AM",
    description:
      "High decibel sound system playing after 11:30 PM on Friday night exceeding community quiet hours.",
    status: "In Progress",
    priority: "High",
    protocolTitle: "Gatehouse & Patrol Security Response Active Protocol",
    protocolSummary:
      "Guardhouse camera #4 alerted. Control room monitoring gate sector and logging entry attempts.",
    assignedUnit: "Assigned Unit: Patrol Officer Davis (Unit 2)",
    timeline: [
      {
        _id: "tl-1",
        title: "Ticket Created",
        description: "Reported by resident.",
        byLabel: "By: Marcus Campbell",
        timeLabel: "Aug 14, 8:10 AM",
      },
      {
        _id: "tl-2",
        title: "Patrol Unit Dispatched",
        description:
          "Patrol Officer Davis (Unit 2) dispatched to Palm Crescent sector to issue quiet-hours advisory.",
        byLabel: "By: GEMINI SECURE Patrol",
        timeLabel: "Aug 15, 11:00 AM",
      },
    ],
  },
  {
    _id: "inc-1",
    code: "#INC-1",
    title: "Suspicious Vehicle",
    location: "Main Gate Area · Yesterday · 9:15 PM",
    timestampLabel: "Yesterday · 9:15 PM",
    description:
      "Person loitering near the main gate around 9:00 PM in an unregistered sedan.",
    status: "In Progress",
    priority: "High",
    protocolTitle: "Gatehouse & Patrol Security Response Active Protocol",
    protocolSummary:
      "Main gate LPR camera flagged unregistered vehicle. Patrol officer verifying perimeter.",
    assignedUnit: "Assigned Unit: Patrol Officer Bailey (Unit 1)",
    timeline: [
      {
        _id: "tl-3",
        title: "Ticket Created",
        description: "Reported via Resident Portal.",
        byLabel: "By: Jhon Doe",
        timeLabel: "Oct 17, 9:15 PM",
      },
    ],
  },
  {
    _id: "inc-3",
    code: "#INC-3",
    title: "Street Light Out",
    location: "Phase 2, Block B · 12 Oct 2026 · 4:10 PM",
    timestampLabel: "12 Oct 2026 · 4:10 PM",
    description:
      "Street light not working for the last 3 days along pedestrian walkway.",
    status: "Completed",
    priority: "Medium",
    protocolTitle: "Maintenance & Electrical Response Completed",
    protocolSummary:
      "LED fixture ballast replaced and tested overnight by estate electrician.",
    assignedUnit: "Assigned Unit: Electrical Maintenance Team",
    timeline: [
      {
        _id: "tl-4",
        title: "Work Order Resolved",
        description: "Photocell and LED module replaced.",
        byLabel: "By: Facilities Crew",
        timeLabel: "13 Oct, 2:15 PM",
      },
    ],
  },
  {
    _id: "inc-4",
    code: "#INC-4",
    title: "Water Leak Near Clubhouse",
    location: "Phase 2, Block B · Clubhouse Entrance · 10 Oct 2026 · 1:45 PM",
    timestampLabel: "10 Oct 2026 · 1:45 PM",
    description:
      "Pipe leaking near the clubhouse entrance with water pooling on ground.",
    status: "Completed",
    priority: "Medium",
    protocolTitle: "Plumbing Maintenance Completed",
    protocolSummary: "Irrigation elbow joint replaced and valve sealed.",
    assignedUnit: "Assigned Unit: Plumbing Contractor",
    timeline: [
      {
        _id: "tl-5",
        title: "Leak Repaired",
        description: "Main irrigation valve pressure tested.",
        byLabel: "By: Facilities Crew",
        timeLabel: "10 Oct, 5:20 PM",
      },
    ],
  },
];

export const DUMMY_MEETINGS: ICommunityMeeting[] = [
  {
    _id: "meet-1",
    shortLabel: "2026 Annual General Meeting (AGM) & Community Election",
    title: "2026 Annual General Meeting (AGM) & Community Election",
    rsvpStatusLabel: "AGM RSVP Confirmed",
    dateTimeLocation:
      "Sunday, Sept 6, 2026 · 4:00 PM – 6:30 PM · Community Clubhouse & Online Hybrid",
    monthLabel: "SEP",
    dayNumber: "6",
    venueShort: "Community Clubhouse & Online Hybrid",
    streamDescription: "Encrypted link for registered residents (Lot 125)",
    selectedRsvp: "IN_PERSON",
    rsvpCounts: {
      IN_PERSON: 120,
      PROXY: 13,
      ONLINE: 37,
      CANNOT_ATTEND: 37,
    },
    agenda: [
      "Welcome, Prayer & Call to Order by President.",
      "Review & Confirmation of 2025 AGM Minutes.",
      "Annual Audited Financial Statements & 2027 Budget Proposal.",
      "Security Infrastructure & New Biometric Gate Arm Report.",
      "E-Voting Protocol & Executive Community Committee Elections.",
      "Open Resident Q&A Forum.",
    ],
    documents: [
      { _id: "md-1", name: "AGM_2026_Agenda.pdf", size: "1.6 MB" },
      { _id: "md-2", name: "2025_Financial_Statement.pdf", size: "1.6 MB" },
    ],
  },
  {
    _id: "meet-2",
    shortLabel: "Quarterly Security & Traffic Flow Town Hall",
    title: "Quarterly Security & Traffic Flow Town Hall",
    rsvpStatusLabel: "RSVP Open",
    dateTimeLocation:
      "Wednesday, Sept 16, 2026 · 7:00 PM – 8:30 PM · Online Broadcast",
    monthLabel: "SEP",
    dayNumber: "16",
    venueShort: "Online Broadcast",
    streamDescription: "Live Zoom/Portal webinar for all verified lots",
    selectedRsvp: "ONLINE",
    rsvpCounts: {
      IN_PERSON: 0,
      PROXY: 8,
      ONLINE: 94,
      CANNOT_ATTEND: 12,
    },
    agenda: [
      "Gatehouse LPR camera rollout update.",
      "Visitor pre-authorization turnaround review.",
      "Speed bump & signage plan for Orchid Way.",
      "Resident Q&A with Marksman Patrol Supervisor.",
    ],
    documents: [
      { _id: "md-3", name: "Security_Briefing_Q3.pdf", size: "1.1 MB" },
    ],
  },
];

export const DUMMY_BYLAWS: ICommunityBylawDoc[] = [
  {
    _id: "bylaw-1",
    fileName: "AGM_2026_Agenda.pdf",
    category: "Governance",
    fileSize: "1.6 MB",
    description:
      "Official order of business, 2025 minutes confirmation, 2027 budget proposal, and e-voting rules for the 2026 Annual General Meeting.",
  },
  {
    _id: "bylaw-2",
    fileName: "2025_Financial_Statement.pdf",
    category: "Financials",
    fileSize: "1.6 MB",
    description:
      "Audited annual community balance sheet, maintenance reserve fund disclosures, and monthly dues utilization report for 2025.",
  },
  {
    _id: "bylaw-3",
    fileName: "2024_Project_Overview.pdf",
    category: "Infrastructure",
    fileSize: "1.6 MB",
    description:
      "Completed estate capital works including solar perimeter lighting, RFID gate arm calibration, and drainage upgrades.",
  },
  {
    _id: "bylaw-4",
    fileName: "Q1_2026_Analysis_Report.pdf",
    category: "Operations",
    fileSize: "1.6 MB",
    description:
      "Quarterly gate traffic telemetry, incident response SLA metrics, and amenity utilization review for Q1 2026.",
  },
];
