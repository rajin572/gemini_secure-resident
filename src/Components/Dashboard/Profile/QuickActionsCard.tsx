import { Link } from "react-router-dom";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { cn } from "@/lib/utils";
import { IResidentProfile } from "@/types";
import { PROFILE_QUICK_ACTIONS } from "./profileConstants";

interface QuickActionsCardProps {
  profile: IResidentProfile;
}

const QuickActionsCard = ({ profile }: QuickActionsCardProps) => {
  return (
    <ReuseCard className="p-5 sm:p-6">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
        Quick Actions
      </h3>
      <div className="mt-4 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
        {PROFILE_QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.key}
              to={action.route}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3 transition-colors hover:bg-slate-50"
            >
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-lg",
                  action.iconClassName
                )}
              >
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-black">
                  {action.title}
                </span>
                <span className="block text-xs text-black">
                  {action.getSubtitle(profile)}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </ReuseCard>
  );
};

export default QuickActionsCard;
