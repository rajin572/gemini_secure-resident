import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AuthCardProps {
  title?: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  headerSlot?: ReactNode;
  footerSlot?: ReactNode;
  children: ReactNode;
  className?: string;
}

const AuthCard = ({
  title,
  description,
  align = "center",
  headerSlot,
  footerSlot,
  children,
  className,
}: AuthCardProps) => {
  return (
    <div
      className={cn(
        "w-full max-w-[460px] rounded-2xl border border-[#1a2744] bg-[#0b172a] p-6 sm:p-8 shadow-2xl shadow-black/50",
        className
      )}
    >
      {headerSlot && <div className="mb-6">{headerSlot}</div>}

      {(title || description) && (
        <div className={cn("mb-6", align === "center" ? "text-center" : "text-left")}>
          {title && (
            <h2 className="text-2xl font-bold tracking-tight text-white">
              {title}
            </h2>
          )}
          {description && (
            <div className="mt-1.5 text-sm text-[#8ea1be] leading-relaxed">
              {description}
            </div>
          )}
        </div>
      )}

      {children}

      {footerSlot && <div className="mt-5 text-center">{footerSlot}</div>}
    </div>
  );
};

export default AuthCard;
