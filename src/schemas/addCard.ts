import * as z from "zod";
import { optionalText, requiredText } from "./common";

export const addCardSchema = z.object({
  cardholderName: requiredText("Cardholder name", 120),
  cardNumber: z
    .string()
    .trim()
    .min(1, "Card number is required")
    .refine((v) => /^\d{13,19}$/.test(v.replace(/\s/g, "")), "Enter a valid card number"),
  expiry: z
    .string()
    .trim()
    .min(1, "Expiry date is required")
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use MM/YY format"),
  cvv: z
    .string()
    .trim()
    .min(1, "CVV is required")
    .regex(/^\d{3,4}$/, "Enter a valid CVV"),
  bankName: requiredText("Issuing bank", 120),
  nickname: optionalText("Nickname", 60),
  isDefault: z.boolean(),
});

export type AddCardFormValues = z.infer<typeof addCardSchema>;
