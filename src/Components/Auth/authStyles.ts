import { CSSProperties } from "react";

export const authInputClassName =
  "bg-[#101e38]! border-[#1f3154]! focus:border-[#2563eb]! h-11! py-0! text-sm! text-base-color! placeholder:text-[#667a99]! rounded-lg!";

export const authSelectTriggerClassName = `${authInputClassName} w-full shadow-none! data-[placeholder]:text-[#667a99]!`;

export const authSelectContentClassName =
  "bg-[#101e38] border-[#1f3154] text-white";

export const authPasswordToggleClassName =
  "text-[#6e82a3] hover:text-base-color transition-colors";

export const authPrimaryButtonClassName =
  "w-full h-11 rounded-lg bg-[#0d5ef4] hover:bg-[#0b52d6] text-white text-sm font-semibold transition-colors cursor-pointer";

export const authSecondaryButtonClassName =
  "h-11 rounded-lg border border-[#1f3154] bg-[#0d1930] hover:bg-[#132240] text-white text-sm font-semibold transition-colors cursor-pointer";

export const authLabelClassName = "text-xs font-medium text-[#d7e2f2]";

export const authCardClassName =
  "w-full max-w-[465px] rounded-2xl border border-[#182744] bg-[#0a162b] p-6 sm:p-8 shadow-2xl shadow-black/50";

export const authOtpInputStyle: CSSProperties = {
  width: "48px",
  height: "48px",
  borderRadius: "10px",
  backgroundColor: "#101e38",
  border: "1px solid #22355a",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: 600,
  textAlign: "center",
  outline: "none",
};
