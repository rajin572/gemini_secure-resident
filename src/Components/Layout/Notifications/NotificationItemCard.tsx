import dayjs from "dayjs";
import {
  Bell,
  Calendar,
  CreditCard,
  EllipsisVertical,
  Mail,
  MailOpen,
  ShieldAlert,
  Trash2,
  Users,
  Wrench,
} from "lucide-react";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import { INotification, TNotificationKind } from "@/types";
import { cn } from "@/lib/utils";

const BLUE_ICON = "bg-blue-50 text-[#155dfc]";
const RED_ICON = "bg-red-50 text-[#e7000b]";

const KIND_ICON_CONFIG: Record<
  TNotificationKind,
  { icon: typeof Bell; containerClassName: string }
> = {
  security: { icon: ShieldAlert, containerClassName: RED_ICON },
  emergency: { icon: ShieldAlert, containerClassName: RED_ICON },
  visitor: { icon: Users, containerClassName: BLUE_ICON },
  amenity: { icon: Calendar, containerClassName: BLUE_ICON },
  notice: { icon: Bell, containerClassName: BLUE_ICON },
  maintenance: { icon: Wrench, containerClassName: BLUE_ICON },
  dues: { icon: CreditCard, containerClassName: "bg-amber-50 text-[#e17100]" },
};

const FALLBACK_ICON_CONFIG = {
  icon: Bell,
  containerClassName: "bg-slate-100 text-slate-600",
};

const getTimeLabel = (value: string) => {
  const date = dayjs(value);
  if (date.isSame(dayjs(), "day")) return date.format("h:mm A");
  if (date.isSame(dayjs().subtract(1, "day"), "day")) return "Yesterday";
  return date.format("D MMM YYYY");
};

interface NotificationItemCardProps {
  notification: INotification;
  onOpen: (notification: INotification) => void;
  onToggleRead: (notification: INotification) => void;
  onDelete: (notification: INotification) => void;
}

const NotificationItemCard = ({
  notification,
  onOpen,
  onToggleRead,
  onDelete,
}: NotificationItemCardProps) => {
  const { title, body, type } = notification.data;
  const isUnread = !notification.read_at;
  const config =
    KIND_ICON_CONFIG[type as TNotificationKind] ?? FALLBACK_ICON_CONFIG;
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "group relative hover:bg-slate-50 transition-colors",
        isUnread && "bg-[#f9fbff]"
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(notification)}
        className="w-full flex items-start gap-3.5 px-6 py-4 text-left cursor-pointer"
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
              {type}
            </span>
            <span className="text-sm text-black shrink-0">
              {getTimeLabel(notification.created_at)}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-bold text-black">{title}</p>
            {isUnread && (
              <Tag
                theme="blue"
                className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-blue-50 text-[#155dfc]"
              >
                NEW
              </Tag>
            )}
          </div>

          <p className="pr-8 text-xs sm:text-[12.5px] leading-relaxed text-black break-words">
            {body}
          </p>
        </div>
      </button>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          aria-label="Notification actions"
          className="absolute bottom-3 right-4 flex size-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-200/70 hover:text-black cursor-pointer transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100"
        >
          <EllipsisVertical className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-44 rounded-lg border-slate-200 bg-white p-1 text-black"
        >
          <DropdownMenuItem
            className="cursor-pointer gap-2 text-sm text-black focus:bg-slate-100 focus:text-black"
            onClick={() => onToggleRead(notification)}
          >
            {isUnread ? (
              <MailOpen className="size-4 text-black" />
            ) : (
              <Mail className="size-4 text-black" />
            )}
            {isUnread ? "Mark as read" : "Mark as unread"}
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer gap-2 text-sm text-[#e7000b] focus:bg-red-50 focus:text-[#e7000b]"
            onClick={() => onDelete(notification)}
          >
            <Trash2 className="size-4 text-[#e7000b]" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default NotificationItemCard;
