import {
  IAutoPaySettings,
  IDuesSummary,
  IDuesTransaction,
  IPaymentCard,
} from "@/types";

export const DUMMY_DUES_SUMMARY: IDuesSummary = {
  communityName: "Phoenix Park Village 1",
  lotLabel: "Lot 125",
  currency: "JMD",
  amountDue: 125,
  dueDate: "2026-10-31T00:00:00",
  accountStatus: "OVERDUE",
};

const description = "Community Dues - Sep 2026";

export const DUMMY_DUES_TRANSACTIONS: IDuesTransaction[] = [
  {
    _id: "txn-2540",
    receiptNumber: "REC-PPV1-2026-2540",
    description,
    currency: "JMD",
    amount: 125,
    status: "PAID",
    paidAt: "2026-10-15T10:14:00",
    paymentMethodLabel: "VISA •••• 6486",
  },
  {
    _id: "txn-2539",
    receiptNumber: "REC-PPV1-2026-2539",
    description,
    currency: "JMD",
    amount: 125,
    status: "FAILED",
    paidAt: "2026-10-15T09:48:00",
    paymentMethodLabel: "Mastercard •••• 5654",
  },
  {
    _id: "txn-2532",
    receiptNumber: "REC-PPV1-2026-2532",
    description,
    currency: "JMD",
    amount: 125,
    status: "PAID",
    paidAt: "2026-10-14T16:20:00",
    paymentMethodLabel: "VISA •••• 6486",
  },
  {
    _id: "txn-2528",
    receiptNumber: "REC-PPV1-2026-2528",
    description,
    currency: "JMD",
    amount: 125,
    status: "FAILED",
    paidAt: "2026-10-13T11:05:00",
    paymentMethodLabel: "Mastercard •••• 5654",
  },
  {
    _id: "txn-2515",
    receiptNumber: "REC-PPV1-2026-2515",
    description,
    currency: "JMD",
    amount: 125,
    status: "PAID",
    paidAt: "2026-09-28T08:42:00",
    paymentMethodLabel: "VISA •••• 6486",
  },
];

export const DUMMY_PAYMENT_CARDS: IPaymentCard[] = [
  {
    _id: "card-visa-6486",
    brand: "VISA",
    nickname: "NCB KeyCard Gold",
    last4: "6486",
    expiry: "12/28",
    bankName: "ScotiaBank Jamaica",
    cardholderName: "Jhon Doe",
    isDefault: true,
  },
  {
    _id: "card-mc-5654",
    brand: "MASTERCARD",
    nickname: "Scotia Master",
    last4: "5654",
    expiry: "12/28",
    bankName: "ScotiaBank Jamaica",
    cardholderName: "Jhon Doe",
    isDefault: false,
  },
];

export const DUMMY_AUTOPAY: IAutoPaySettings = {
  enabled: true,
  nextPaymentDate: "2026-10-31T00:00:00",
  currency: "JMD",
  amount: 125,
  frequency: "Monthly",
  frequencyNote: "On Due Date",
};

export const getDummyTransaction = (id?: string): IDuesTransaction =>
  DUMMY_DUES_TRANSACTIONS.find((item) => item._id === id) ??
  DUMMY_DUES_TRANSACTIONS[0];
