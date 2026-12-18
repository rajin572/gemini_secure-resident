export type TCommunityTab =
  | "all"
  | "amenities"
  | "notices"
  | "voting"
  | "incidents"
  | "meetings"
  | "bylaws";

export type TAmenitySubTab = "all" | "bookings" | "calendar";

export type TBookingStatus =
  | "Upcoming"
  | "Payment Pending"
  | "Completed"
  | "Cancelled";

export type TAmenityPaymentMode = "online" | "office";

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
  /** Set for "Payment Pending" bookings: when the office payment is due. */
  payByLabel?: string;
}

export interface ISavedPaymentCard {
  _id: string;
  brandName: string;
  last4: string;
  expiry: string;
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

