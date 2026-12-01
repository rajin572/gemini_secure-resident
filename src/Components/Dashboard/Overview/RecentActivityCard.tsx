import { ArrowRight, CalendarDays, ChevronRight, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { IHomeRecentActivityItem } from "@/types";
import { cn } from "@/lib/utils";

interface RecentActivityCardProps {
  items: IHomeRecentActivityItem[];
}

const ACTIVITY_STYLE_MAP: Record<
  IHomeRecentActivityItem["kind"],
  { icon: typeof Users; bgClassName: string }
> = {
  VISITOR: { icon: Users, bgClassName: "bg-[#00a859]" },
  AMENITY: { icon: CalendarDays, bgClassName: "bg-[#7c3aed]" },
  DUES: { icon: Users, bgClassName: "bg-[#0d5ef4]" },
  NOTICE: { icon: Users, bgClassName: "bg-[#f59e0b]" },
};

const RecentActivityCard = ({ items }: RecentActivityCardProps) => {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-2xs space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold uppercase text-black">
          RECENT ACTIVITY
        </h2>
        <Link
          to="/admin/visitors"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#0e5cff] hover:text-[#0b4fe0] transition-colors"
        >
          <span>View Visitors</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-slate-100">
        {items.map((item) => {
          const style = ACTIVITY_STYLE_MAP[item.kind];
          const Icon = style.icon;
          return (
            <Link
              key={item._id}
              to={item.targetRoute}
              className="flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1 hover:bg-slate-50/70 -mx-2 px-2 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-xl text-white",
                    style.bgClassName
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-semibold text-black truncate">
                    {item.title}
                  </p>
                  <p className="text-xs sm:text-sm text-black truncate">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 text-right">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-black">
                    {item.dayLabel}
                  </p>
                  <p className="text-xs text-black">{item.timeLabel}</p>
                </div>
                <ChevronRight className="size-4 text-black" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default RecentActivityCard;
