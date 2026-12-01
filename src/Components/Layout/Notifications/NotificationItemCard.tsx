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
    containerClassName: "bg-red-50 text-[#e7000b]",
  },
  VISITOR: {
    icon: Users,
    containerClassName: "bg-blue-50 text-[#155dfc]",
  },
  AMENITY: {
    icon: Calendar,
    containerClassName: "bg-blue-50 text-[#155dfc]",
  },
  NOTICE: {
    icon: Bell,
    containerClassName: "bg-blue-50 text-[#155dfc]",
  },
  DUES: {
    icon: CreditCard,
    containerClassName: "bg-amber-50 text-[#e17100]",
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
      className={cn(
        "w-full flex items-start gap-3.5 px-6 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer",
        notification.isUnread && "bg-[#f9fbff]"
      )}
    >
      <div
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg",
          config.containerClassName
        )}
      >
        <Icon className="size-4" />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-bold uppercase text-black">
            {notification.category}
          </span>
          <span className="text-sm text-black shrink-0">
            {notification.timestampLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-bold text-black">
            {notification.title}
          </p>
          {notification.isUnread && (
            <Tag
              theme="blue"
              className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-blue-50 text-[#155dfc]"
            >
              NEW
            </Tag>
          )}
        </div>

        <p className="text-xs sm:text-[12.5px] leading-relaxed text-black">
          {notification.description}
        </p>
      </div>
    </button>
  );
};

export default NotificationItemCard;
