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

export const amenityPaymentSchema = z
  .object({
    paymentMode: z.enum(["online", "office"]),
    cardId: z.string(),
    agreeTerms: z.boolean().refine((val) => val === true, {
      message: "Please agree to the Amenity Booking Terms & Conditions",
    }),
  })
  .superRefine((values, ctx) => {
    if (values.paymentMode === "online" && !values.cardId.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["cardId"],
        message: "Payment Method is required",
      });
    }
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
  category: z.enum(["low", "medium", "high", "critical"]),
  details: requiredText("Incident Details", 1500),
  location_details: requiredText("Exact Location", 255),
  attachments: z.array(z.custom<FileWithPreview>()).max(5),
});

export type CommunityIncidentFormValues = z.infer<typeof communityIncidentSchema>;
