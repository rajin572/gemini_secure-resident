import { ReactNode } from "react";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
}

export const SettingsSection = ({ title, children }: SettingsSectionProps) => {
  return (
    <ReuseCard className="overflow-hidden">
      <h2 className="px-5 py-4 text-sm font-semibold uppercase tracking-wide text-black sm:px-6">
        {title}
      </h2>
      <div className="divide-y divide-slate-200 border-t border-slate-200">
        {children}
      </div>
    </ReuseCard>
  );
};

interface SettingRowProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  compact?: boolean;
  children: ReactNode;
}

export const SettingRow = ({
  title,
  description,
  icon,
  compact = false,
  children,
}: SettingRowProps) => {
  return (
    <div className="flex flex-col gap-3 px-5 py-4 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        {icon}
        <div className="min-w-0">
          <p
            className={
              compact
                ? "text-xs text-black"
                : "text-sm font-medium text-black"
            }
          >
            {title}
          </p>
          {description && <p className="text-xs text-black">{description}</p>}
        </div>
      </div>
      <div className="shrink-0 self-start min-[560px]:self-auto">{children}</div>
    </div>
  );
};
