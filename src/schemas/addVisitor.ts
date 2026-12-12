import * as z from "zod";
import { optionalText, requiredText } from "./common";

export const VISITOR_CATEGORY_VALUES = [
  "guest",
  "delivery",
  "contractor",
  "taxi_ride",
  "family",
  "service",
] as const;

export const addVisitorSchema = z
  .object({
    category: z.enum(VISITOR_CATEGORY_VALUES),
    fullName: requiredText("Visitor name", 120),
    mobile: optionalText("Mobile number", 30),
    visitDate: z.date({ error: "Visit date is required" }),
    visitTime: z.date({ error: "Visit time is required" }),
    endDate: z.date({ error: "End date is required" }),
    endTime: z.date({ error: "End time is required" }),
    licensePlate: optionalText("License plate", 20),
    notes: optionalText("Notes", 500),
  })
  .refine(
    (v) => {
      const start = new Date(v.visitDate);
      start.setHours(v.visitTime.getHours(), v.visitTime.getMinutes(), 0, 0);
      const end = new Date(v.endDate);
      end.setHours(v.endTime.getHours(), v.endTime.getMinutes(), 0, 0);
      return end > start;
    },
    { path: ["endTime"], message: "End time must be after the visit time" }
  );

export type AddVisitorFormValues = z.infer<typeof addVisitorSchema>;
