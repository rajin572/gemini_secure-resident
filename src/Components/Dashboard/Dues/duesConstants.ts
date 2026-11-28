import { CircleCheck, CircleX, Clock, LucideIcon } from "lucide-react";
import {
  DueAccountStatus,
  DuesPaymentStatus,
  PaymentInstallment,
} from "@/types";

export const DUES_RECENT_LIMIT = 5;
export const DUES_HISTORY_LIMIT = 10;

export const INSTALLMENT_OPTIONS: Array<{
  percent: PaymentInstallment;
  fraction: string;
}> = [
  { percent: 25, fraction: "1/4th" },
  { percent: 50, fraction: "Half" },
  { percent: 75, fraction: "3/4th" },
  { percent: 100, fraction: "Full" },
];

export const TRANSACTION_STATUS_META: Record<
  DuesPaymentStatus,
  {
    title: string;
    label: string;
    icon: LucideIcon;
    iconBoxClassName: string;
    amountClassName: string;
    resultTitle: string;
    resultMessage: string;
    resultHeaderClassName: string;
    resultIconClassName: string;
    resultTagClassName: string;
    resultTagLabel: string;
  }
> = {
  PAID: {
    title: "Payment Successful.",
    label: "Paid",
    icon: CircleCheck,
    iconBoxClassName: "bg-emerald-50 text-emerald-600",
    amountClassName: "text-emerald-700",
    resultTitle: "Payment Successful!",
    resultMessage: "Your Community dues payment has been processed successfully.",
    resultHeaderClassName: "bg-emerald-50",
    resultIconClassName: "bg-emerald-600",
    resultTagClassName: "bg-emerald-50 text-emerald-700",
    resultTagLabel: "Completed",
  },
  FAILED: {
    title: "Payment Failed.",
    label: "Failed",
    icon: CircleX,
    iconBoxClassName: "bg-red-50 text-red-600",
    amountClassName: "text-red-600",
    resultTitle: "Payment Failed",
    resultMessage: "We could not process your Community dues payment.",
    resultHeaderClassName: "bg-red-50",
    resultIconClassName: "bg-red-600",
    resultTagClassName: "bg-red-50 text-red-700",
    resultTagLabel: "Failed",
  },
  PENDING: {
    title: "Payment Pending.",
    label: "Pending",
    icon: Clock,
    iconBoxClassName: "bg-amber-50 text-amber-600",
    amountClassName: "text-amber-600",
    resultTitle: "Payment Pending",
    resultMessage: "Your Community dues payment is being processed.",
    resultHeaderClassName: "bg-amber-50",
    resultIconClassName: "bg-amber-500",
    resultTagClassName: "bg-amber-50 text-amber-700",
    resultTagLabel: "Pending",
  },
};

export const ACCOUNT_STATUS_META: Record<
  DueAccountStatus,
  { label: string; className: string }
> = {
  OVERDUE: { label: "Overdue", className: "text-red-600" },
  CURRENT: { label: "Current", className: "text-emerald-600" },
  PAID: { label: "Paid Up", className: "text-emerald-600" },
};
