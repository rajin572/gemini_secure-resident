import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AmenityPaymentNoticeProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

/** Amber "!" notice used for pay-later / payment-pending messages. */
const AmenityPaymentNotice = ({
  title,
  children,
  className,
}: AmenityPaymentNoticeProps) => (
  <div
    className={cn(
      "flex gap-3 rounded-xl border border-[#fde9b8] bg-[#fffaeb] px-4 py-3.5",
      title ? "items-start" : "items-center",
      className
    )}
  >
    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#f6a609] text-base font-bold text-white">
      !
    </span>
    <div className="min-w-0 space-y-0.5">
      {title && (
        <p className="text-sm font-semibold text-[#93400d]">{title}</p>
      )}
      <p className="text-xs leading-[18px] text-[#8b7b6b]">{children}</p>
    </div>
  </div>
);

export default AmenityPaymentNotice;
