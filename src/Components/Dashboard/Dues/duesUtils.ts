import { IPaymentCard, PaymentInstallment } from "@/types";

export const getInstallmentAmount = (
  totalDue: number,
  percent: PaymentInstallment
): number => Math.round(totalDue * percent) / 100;

export const formatCardMask = (
  card: Pick<IPaymentCard, "last4" | "expiry">
): string => `•••• ${card.last4} · Exp ${card.expiry}`;

export const formatCardMethod = (
  card: Pick<IPaymentCard, "brand" | "last4">
): string => `${card.brand} •••• ${card.last4}`;
