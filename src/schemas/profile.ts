import * as z from "zod";
import { emailAddress, phoneNumber, requiredText } from "./common";
import { uploadedFilesSchema } from "./upload";

export const personalInfoSchema = z.object({
  firstName: requiredText("First name", 60),
  lastName: requiredText("Last name", 60),
  email: emailAddress,
  phone: phoneNumber,
  communityName: requiredText("Community name", 120),
  phaseLabel: requiredText("Phase", 40),
  lotLabel: requiredText("Lot number", 40),
  photo: uploadedFilesSchema,
});

export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;

const familyMemberShape = {
  firstName: requiredText("First name", 60),
  lastName: requiredText("Last name", 60),
  email: emailAddress,
  phone: phoneNumber,
  relation: requiredText("Household type", 40),
  photo: uploadedFilesSchema,
};

export const addFamilyMemberSchema = z.object({
  ...familyMemberShape,
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const editFamilyMemberSchema = z.object({
  ...familyMemberShape,
  password: z
    .string()
    .refine((value) => value === "" || value.length >= 8, "Password must be at least 8 characters"),
});

export type FamilyMemberFormValues = z.infer<typeof addFamilyMemberSchema>;

export const vehicleSchema = z.object({
  vehicleType: requiredText("Vehicle type", 40),
  licensePlate: requiredText("License plate", 20),
  model: requiredText("Vehicle model & make", 80),
  color: requiredText("Vehicle color", 40),
  image: uploadedFilesSchema,
});

export type VehicleFormValues = z.infer<typeof vehicleSchema>;

export const emergencyContactSchema = z.object({
  firstName: requiredText("First name", 60),
  lastName: requiredText("Last name", 60),
  relation: requiredText("Contact type", 40),
  phone: phoneNumber,
  email: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || emailAddress.safeParse(value).success,
      "Enter a valid email address"
    ),
  photo: uploadedFilesSchema,
});

export type EmergencyContactFormValues = z.infer<typeof emergencyContactSchema>;

export const appSettingsSchema = z.object({
  biometricEnabled: z.boolean(),
  panicHoldSeconds: z.number(),
  currency: z.enum(["JMD", "USD"]),
  offlineSyncEnabled: z.boolean(),
});

export type AppSettingsFormValues = z.infer<typeof appSettingsSchema>;
