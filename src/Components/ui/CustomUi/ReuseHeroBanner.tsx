import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ReuseHeroBannerProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

const ReuseHeroBanner = ({
  title,
  description,
  icon,
  action,
  className,
}: ReuseHeroBannerProps) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-2xl bg-[#082554] px-5 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-6",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-4">
        {icon && (
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#0d5bff] text-white">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-tight tracking-tight sm:text-[28px]">
            {title}
          </h1>
          {description && (
            <p className="mt-0.5 text-sm text-white/90">{description}</p>
          )}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default ReuseHeroBanner;
