import * as z from "zod";
import { requiredText } from "./common";

export const reportIncidentSchema = z.object({
  category: requiredText("Category"),
  title: requiredText("Incident Title", 120),
  location: requiredText("Location", 120),
  description: requiredText("Description", 1000),
  urgent: z.boolean().optional(),
});

export type ReportIncidentFormValues = z.infer<typeof reportIncidentSchema>;
