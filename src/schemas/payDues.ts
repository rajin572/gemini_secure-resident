import * as z from "zod";
import { requiredText } from "./common";

export const INSTALLMENT_VALUES = [25, 50, 75, 100] as const;

export const payDuesSchema = z.object({
  installmentPercent: z.union([
    z.literal(25),
    z.literal(50),
    z.literal(75),
    z.literal(100),
  ]),
  cardId: requiredText("Payment method"),
});

export type PayDuesFormValues = z.infer<typeof payDuesSchema>;
