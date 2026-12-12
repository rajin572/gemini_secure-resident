import * as z from "zod";
import { requiredText } from "./common";
import { uploadedFilesSchema } from "./upload";

export const MAINTENANCE_PRIORITY_VALUES = [
  "low",
  "medium",
  "high",
  "critical",
] as const;

export const maintenanceRequestSchema = z.object({
  category: requiredText("Category", 80),
  issue_title: requiredText("Issue summary", 255),
  description: requiredText("Description", 1500),
  priority: z.enum(MAINTENANCE_PRIORITY_VALUES),
  location_details: requiredText("Location", 255),
  attachments: uploadedFilesSchema,
});

export type MaintenanceRequestFormValues = z.infer<
  typeof maintenanceRequestSchema
>;
