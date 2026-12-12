import { PanicHoldSeconds } from "@/types";

const PANIC_HOLD_KEY = "gemini_secure_panic_hold_seconds";
const DEFAULT_PANIC_HOLD: PanicHoldSeconds = 2.5;

export const PANIC_HOLD_VALUES: PanicHoldSeconds[] = [1.5, 2.5, 3.5, 5];

export const getPanicHoldSeconds = (): PanicHoldSeconds => {
  const stored = Number(localStorage.getItem(PANIC_HOLD_KEY));
  return PANIC_HOLD_VALUES.find((value) => value === stored) ?? DEFAULT_PANIC_HOLD;
};

export const setPanicHoldSeconds = (value: PanicHoldSeconds) => {
  localStorage.setItem(PANIC_HOLD_KEY, String(value));
};
