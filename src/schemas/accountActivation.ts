import * as z from "zod";
import { emailAddress, phoneNumber, requiredText } from "./common";
import { newPassword } from "./changePassword";
import { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";

export const activationPersonalSchema = z.object({
  communityId: z.string().min(1, "Select your community"),
  firstName: requiredText("First Name"),
  lastName: requiredText("Last Name"),
  email: emailAddress,
  phone: phoneNumber,
  role: z.enum(["HomeOwner", "Tenant"]),
});

export type ActivationPersonalFormValues = z.infer<typeof activationPersonalSchema>;

export const activationUnitSchema = z.object({
  phase: requiredText("Phase"),
  lotNumber: requiredText("Lot Number"),
  streetName: requiredText("Street Name / Avenue"),
});

export type ActivationUnitFormValues = z.infer<typeof activationUnitSchema>;

export const activationIdentitySchema = z
  .object({
    documents: z
      .array(z.custom<FileWithPreview>())
      .min(1, "Upload at least one proof of identity")
      .max(3, "Maximum 3 documents allowed"),
    password: newPassword,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ActivationIdentityFormValues = z.infer<typeof activationIdentitySchema>;

export const activationConfirmationSchema = z.object({
  agreeCovenants: z.boolean().refine((val) => val === true, {
    message: "You must agree to the community covenants and policies",
  }),
  enableGpsTelemetry: z.boolean().optional(),
});

export type ActivationConfirmationFormValues = z.infer<
  typeof activationConfirmationSchema
>;
