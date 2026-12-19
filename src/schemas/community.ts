import * as z from "zod";
import { requiredDate, requiredText, wholeNumber } from "./common";
import { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";

export const getAmenityBookingSchema = (capacity: number) =>
  z.object({
    reservationDate: requiredDate("Reservation Date"),
    slotName: requiredText("Time Slot"),
    attendees: wholeNumber("Attendees", { min: 1, max: Math.max(capacity, 1) }),
    lotNumber: requiredText("Lot Number"),
    eventTitle: requiredText("Event Title", 120),
    agreeBylaws: z.boolean().refine((val) => val === true, {
      message: "Please agree to the Community Bylaws",
    }),
  });

export type AmenityBookingFormValues = z.infer<
  ReturnType<typeof getAmenityBookingSchema>
>;

export const amenityPaymentSchema = z.object({
  offlinePaymentType: z.enum(["cash", "bank_transfer", "cheque"]),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: "Please agree to the Amenity Booking Terms & Conditions",
  }),
});

export type AmenityPaymentFormValues = z.infer<typeof amenityPaymentSchema>;

export const communityIncidentSchema = z.object({
  classification: requiredText("Incident Classification"),
  category: z.enum(["low", "medium", "high", "critical"]),
  details: requiredText("Incident Details", 1500),
  location_details: requiredText("Exact Location", 255),
  attachments: z.array(z.custom<FileWithPreview>()).max(5),
});

export type CommunityIncidentFormValues = z.infer<typeof communityIncidentSchema>;
