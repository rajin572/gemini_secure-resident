import * as z from "zod";
import { requiredDate, requiredText, wholeNumber } from "./common";
import { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";

export const amenityBookingSchema = z.object({
  reservationDate: requiredDate("Reservation Date"),
  slotId: requiredText("Time Slot"),
  attendees: wholeNumber("Attendees", { min: 1, max: 200 }),
  lotNumber: requiredText("Lot Number"),
  eventTitle: requiredText("Event Title", 120),
  agreeBylaws: z.boolean().refine((val) => val === true, {
    message: "Please agree to the Community Bylaws",
  }),
});

export type AmenityBookingFormValues = z.infer<typeof amenityBookingSchema>;

export const amenityPaymentSchema = z.object({
  cardId: requiredText("Payment Method"),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: "Please agree to the Amenity Booking Terms & Conditions",
  }),
});

export type AmenityPaymentFormValues = z.infer<typeof amenityPaymentSchema>;

export const addPaymentCardSchema = z.object({
  cardHolder: requiredText("Cardholder Name"),
  cardNumber: requiredText("Card Number"),
  expiry: requiredText("Expiry Date"),
  cvv: requiredText("CVV"),
});

export type AddPaymentCardFormValues = z.infer<typeof addPaymentCardSchema>;

export const communityIncidentSchema = z.object({
  classification: requiredText("Incident Classification"),
  priority: z.enum(["Low", "Medium", "High", "Critical"]),
  details: requiredText("Incident Details", 1500),
  exactLocation: requiredText("Exact Location", 150),
  evidence: z.array(z.custom<FileWithPreview>()).max(5).optional(),
});

export type CommunityIncidentFormValues = z.infer<typeof communityIncidentSchema>;
