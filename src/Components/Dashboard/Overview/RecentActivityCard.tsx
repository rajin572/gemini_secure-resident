import {
  ArrowRight,
  Bell,
  Car,
  ChevronRight,
  ShieldAlert,
  UserPlus,
  Users,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IRecentActivity, RecentActivityCategory } from "@/types";
import { useGetRecentActivitiesQuery } from "@/redux/features/home/homeApi";
import { cn } from "@/lib/utils";

const ACTIVITY_STYLE_MAP: Record<
  RecentActivityCategory,
  {
    icon: typeof Users;
    bgClassName: string;
    getRoute: (referenceId: number | null) => string | null;
  }
> = {
  emergency: {
    icon: ShieldAlert,
    bgClassName: "bg-[#e7000b]",
    getRoute: () => null,
  },
  visitor: {
    icon: Users,
    bgClassName: "bg-[#00a859]",
    getRoute: (id) => (id ? `/admin/visitors/${id}/pass` : "/admin/visitors"),
  },
  maintenance: {
    icon: Wrench,
    bgClassName: "bg-[#0d5ef4]",
    getRoute: (id) => (id ? `/admin/maintenance/${id}` : "/admin/maintenance"),
  },
  vehicle: {
    icon: Car,
    bgClassName: "bg-[#f59e0b]",
    getRoute: () => "/admin/profile/vehicles",
  },
  household: {
    icon: UserPlus,
    bgClassName: "bg-[#7c3aed]",
    getRoute: () => "/admin/profile/household",
  },
};

const FALLBACK_STYLE = {
  icon: Bell,
  bgClassName: "bg-slate-500",
  getRoute: () => null,
};

const getDayLabel = (date: dayjs.Dayjs) => {
  if (date.isSame(dayjs(), "day")) return "Today";
  if (date.isSame(dayjs().subtract(1, "day"), "day")) return "Yesterday";
  return date.format("D MMM YYYY");
};

const ActivityRow = ({ item }: { item: IRecentActivity }) => {
  const style =
    ACTIVITY_STYLE_MAP[item.category as RecentActivityCategory] ??
    FALLBACK_STYLE;
  const Icon = style.icon;
  const route = style.getRoute(item.reference_id);
  const createdAt = dayjs(item.created_at);

  const content = (
    <>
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
          {item.subtitle && (
            <p className="text-xs sm:text-sm text-black truncate">
              {item.subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0 text-right">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-black">
            {getDayLabel(createdAt)}
          </p>
          <p className="text-xs text-black">{createdAt.format("h:mm A")}</p>
        </div>
        <ChevronRight
          className={cn("size-4 text-black", !route && "invisible")}
        />
      </div>
    </>
  );

  const rowClassName =
    "flex items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1 -mx-2 px-2 rounded-xl";

  return route ? (
    <Link
      to={route}
      className={cn(rowClassName, "hover:bg-slate-50/70 transition-colors")}
    >
      {content}
    </Link>
  ) : (
    <div className={rowClassName}>{content}</div>
  );
};

const RecentActivityCard = () => {
  const { data, isFetching } = useGetRecentActivitiesQuery(
    { per_page: 10 },
    { refetchOnMountOrArgChange: true }
  );
  const items = data?.data?.data ?? [];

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

      {isFetching ? (
        <div className="py-10 flex justify-center">
          <SpinLoader />
        </div>
      ) : items.length === 0 ? (
        <div className="py-10 text-center text-secondbase-color text-sm">
          No recent activity yet.
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {items.map((item) => (
            <ActivityRow key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
};

export default RecentActivityCard;
