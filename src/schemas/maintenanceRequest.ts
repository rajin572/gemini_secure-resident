import * as z from "zod";
import { requiredText } from "./common";
import { uploadedFilesSchema } from "./upload";

export const MAINTENANCE_PRIORITY_VALUES = [
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
] as const;

export const maintenanceRequestSchema = z.object({
  category: requiredText("Category", 80),
  title: requiredText("Issue summary", 120),
  description: requiredText("Description", 1500),
  priority: z.enum(MAINTENANCE_PRIORITY_VALUES),
  location: requiredText("Location", 160),
  attachments: uploadedFilesSchema,
});

export type MaintenanceRequestFormValues = z.infer<
  typeof maintenanceRequestSchema
>;
