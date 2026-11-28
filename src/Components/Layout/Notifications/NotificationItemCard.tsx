import {
  Bell,
  Calendar,
  CreditCard,
  ShieldAlert,
  Users,
} from "lucide-react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IResidentNotification } from "@/types";
import { cn } from "@/lib/utils";

const CATEGORY_ICON_CONFIG: Record<
  IResidentNotification["category"],
  { icon: typeof Bell; containerClassName: string }
> = {
  SECURITY: {
    icon: ShieldAlert,
    containerClassName: "bg-red-50 text-[#eb0000] border-red-100",
  },
  VISITOR: {
    icon: Users,
    containerClassName: "bg-blue-50 text-[#0d5ef4] border-blue-100",
  },
  AMENITY: {
    icon: Calendar,
    containerClassName: "bg-indigo-50 text-[#2563eb] border-indigo-100",
  },
  NOTICE: {
    icon: Bell,
    containerClassName: "bg-sky-50 text-[#0284c7] border-sky-100",
  },
  DUES: {
    icon: CreditCard,
    containerClassName: "bg-amber-50 text-[#d97706] border-amber-100",
  },
};

interface NotificationItemCardProps {
  notification: IResidentNotification;
  onClick?: (notification: IResidentNotification) => void;
}

const NotificationItemCard = ({
  notification,
  onClick,
}: NotificationItemCardProps) => {
  const config = CATEGORY_ICON_CONFIG[notification.category];
  const Icon = config.icon;

  return (
    <button
      type="button"
      onClick={() => onClick?.(notification)}
      className="w-full flex items-start gap-3.5 px-5 py-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
    >
      <div
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-xl border mt-0.5",
          config.containerClassName
        )}
      >
        <Icon className="size-4" />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-black">
            {notification.category}
          </span>
          <span className="text-[11px] font-medium text-black shrink-0">
            {notification.timestampLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-xs sm:text-[13px] font-bold text-black">
            {notification.title}
          </p>
          {notification.isUnread && (
            <Tag
              theme="blue"
              className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-blue-50 text-[#2563eb]"
            >
              NEW
            </Tag>
          )}
        </div>

        <p className="text-xs leading-relaxed text-black">
          {notification.description}
        </p>
      </div>
    </button>
  );
};

export default NotificationItemCard;
