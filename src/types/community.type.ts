export type TCommunityTab =
  | "all"
  | "amenities"
  | "notices"
  | "voting"
  | "incidents"
  | "meetings"
  | "bylaws";

export type TAmenitySubTab = "all" | "bookings" | "calendar";

export type TBookingStatus = "Upcoming" | "Completed" | "Cancelled";

export type TIncidentStatus = "In Progress" | "Completed";

export type TIncidentPriority = "Low" | "Medium" | "High" | "Critical";

export type TRsvpChoice = "IN_PERSON" | "PROXY" | "ONLINE" | "CANNOT_ATTEND";

export interface IAmenitySlot {
  _id: string;
  label: string;
  timeRange: string;
  durationLabel: string;
  status: "Available" | "Booked";
}

export interface IAmenityItem {
  _id: string;
  name: string;
  imageLabel: string;
  image: string;
  location: string;
  description: string;
  capacity: number;
  feeLabel: string;
  feeAmount: number;
  bondAmount: number;
  operatingHours: string;
  operatingSubtext: string;
  providedOnSite: string[];
  rulesAndBylaws: string[];
  slots: IAmenitySlot[];
}

export interface IAmenityBooking {
  _id: string;
  accessCode: string;
  amenityId: string;
  amenityName: string;
  location: string;
  eventTitle: string;
  dateLabel: string;
  isoDate: string;
  timeLabel: string;
  guestsCount: number;
  rentalCharge: number;
  securityBond: number;
  totalPaid: number;
  status: TBookingStatus;
}

export interface ISavedPaymentCard {
  _id: string;
  brandName: string;
  last4: string;
  expiry: string;
}

export interface ICommunityNoticeItem {
  _id: string;
  category: string;
  isImportant: boolean;
  title: string;
  summary: string;
  publishedLabel: string;
  authorLabel: string;
  greeting: string;
  paragraphs: string[];
  closing: string;
  dateLabel: string;
  timeLabel: string;
  areasAffected: string;
  reason: string;
  attachmentName?: string;
  attachmentSize?: string;
}

export interface IElectionCandidate {
  _id: string;
  name: string;
  lotAddress: string;
  highlights: string[];
  bioQuote: string;
  votesCount: number;
}

export interface IElectionPosition {
  _id: string;
  title: string;
  description: string;
  candidates: IElectionCandidate[];
}

export interface IElectionSummary {
  _id: string;
  title: string;
  subtitle: string;
  votingPeriod: string;
  closesInLabel: string;
  endsAtLabel: string;
  openPositionsCount: number;
  totalCandidatesCount: number;
  electionType: string;
  eligibilityLabel: string;
  eligibleHouseholds: number;
  totalVotesCast: number;
  turnoutPercent: number;
  positions: IElectionPosition[];
  documents: Array<{ _id: string; name: string; size: string }>;
}

export interface ICommunityIncidentItem {
  _id: string;
  code: string;
  title: string;
  location: string;
  timestampLabel: string;
  description: string;
  status: TIncidentStatus;
  priority: TIncidentPriority;
  protocolTitle: string;
  protocolSummary: string;
  assignedUnit: string;
  timeline: Array<{
    _id: string;
    title: string;
    description: string;
    byLabel: string;
    timeLabel: string;
  }>;
}

export interface ICommunityMeeting {
  _id: string;
  shortLabel: string;
  title: string;
  rsvpStatusLabel: string;
  dateTimeLocation: string;
  monthLabel: string;
  dayNumber: string;
  venueShort: string;
  streamDescription: string;
  selectedRsvp: TRsvpChoice;
  rsvpCounts: Record<TRsvpChoice, number>;
  agenda: string[];
  documents: Array<{ _id: string; name: string; size: string }>;
}

export interface ICommunityBylawDoc {
  _id: string;
  fileName: string;
  category: string;
  fileSize: string;
  description: string;
}

export interface ICommunityHubSummary {
  ballotCount: number;
  noticesCount: number;
  incidentsCount: number;
  meetingsCount: number;
  bylawsCount: number;
  lotLabel: string;
}

export interface IBookAmenityRequest {
  amenityId: string;
  reservationDate: string;
  slotId: string;
  attendees: number;
  lotNumber: string;
  eventTitle: string;
  agreeBylaws: boolean;
}

export interface ICastBallotRequest {
  electionId: string;
  selections: Record<string, string>;
}

export interface ICreateCommunityIncidentRequest {
  classification: string;
  priority: TIncidentPriority;
  details: string;
  exactLocation: string;
}

export interface IUpdateMeetingRsvpRequest {
  meetingId: string;
  rsvpChoice: TRsvpChoice;
}
