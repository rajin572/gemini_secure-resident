import { IMeta } from "./common.type";

export type DueAccountStatus = "OVERDUE" | "CURRENT" | "PAID";
export type DuesPaymentStatus = "PAID" | "FAILED" | "PENDING";
export type PaymentCardBrand = "VISA" | "MASTERCARD";
export type PaymentInstallment = 25 | 50 | 75 | 100;

export interface IDuesSummary {
  communityName: string;
  lotLabel: string;
  currency: string;
  amountDue: number;
  dueDate: string;
  accountStatus: DueAccountStatus;
}

export interface IDuesTransaction {
  _id: string;
  receiptNumber: string;
  description: string;
  currency: string;
  amount: number;
  status: DuesPaymentStatus;
  paidAt: string;
  paymentMethodLabel: string;
}

export interface IPaymentCard {
  _id: string;
  brand: PaymentCardBrand;
  nickname: string;
  last4: string;
  expiry: string;
  bankName: string;
  cardholderName: string;
  isDefault: boolean;
}

export interface IAutoPaySettings {
  enabled: boolean;
  nextPaymentDate: string;
  currency: string;
  amount: number;
  frequency: string;
  frequencyNote: string;
}

export interface ICreateDuesPaymentPayload {
  installmentPercent: PaymentInstallment;
  cardId: string;
}

export interface ICreatePaymentCardPayload {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  bankName: string;
  nickname?: string;
  isDefault: boolean;
}

export interface IUpdateAutoPayPayload {
  enabled: boolean;
}

export interface IGetDuesSummaryResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IDuesSummary;
}

export interface IGetDuesTransactionsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IDuesTransaction[];
    meta: IMeta;
  };
}

export interface IGetDuesTransactionResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IDuesTransaction;
}

export interface IGetPaymentCardsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IPaymentCard[];
}

export interface IGetAutoPayResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IAutoPaySettings;
}
