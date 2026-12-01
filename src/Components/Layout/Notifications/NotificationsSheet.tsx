import { useState } from "react";
import { CheckCheck } from "lucide-react";
import ReusableSheet from "@/Components/ui/CustomUi/ReuseableSheet";
import NotificationItemCard from "./NotificationItemCard";
import { DUMMY_RESIDENT_NOTIFICATIONS } from "./notificationsDummyData";
import { TNotificationFilter } from "@/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
// import {
//   useGetResidentNotificationsQuery,
//   useMarkAllNotificationsReadMutation,
// } from "@/redux/features/dashboard/dashboardApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface NotificationsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FILTER_TABS: Array<{ label: string; value: TNotificationFilter }> = [
  { label: "All (5)", value: "ALL" },
  { label: "Unread (5)", value: "UNREAD" },
  { label: "Notices (1)", value: "NOTICE" },
  { label: "Visitors (1)", value: "VISITOR" },
  { label: "Amenities (1)", value: "AMENITY" },
];

const NotificationsSheet = ({
  open,
  onOpenChange,
}: NotificationsSheetProps) => {
  const [activeFilter, setActiveFilter] = useState<TNotificationFilter>("ALL");

  // TODO: wire to useGetResidentNotificationsQuery once the endpoint exists.
  // const { data } = useGetResidentNotificationsQuery(
  //   { filter: activeFilter !== "ALL" ? activeFilter : undefined },
  //   { skip: !open, refetchOnMountOrArgChange: true }
  // );
  // const notifications = data?.data?.notifications ?? DUMMY_RESIDENT_NOTIFICATIONS;

  // TODO: wire to useMarkAllNotificationsReadMutation once the endpoint exists.
  // const [markAllRead] = useMarkAllNotificationsReadMutation();

  const notifications = DUMMY_RESIDENT_NOTIFICATIONS;

  const handleMarkAllRead = async () => {
    // await tryCatchWrapper(
    //   markAllRead,
    //   undefined,
    //   { toastLoadingMessage: "Marking all as read..." }
    // );
    toast.success("All notifications marked as read");
  };

  return (
    <ReusableSheet
      open={open}
      onOpenChange={onOpenChange}
      side="right"
      width="sm:max-w-[448px] w-full"
      className="bg-white text-black border-l border-slate-200 gap-0 [&>button]:top-[29px] [&>button]:right-8 [&>button]:cursor-pointer [&>button>svg]:size-5"
      headerClassName="h-[78px] shrink-0 justify-center border-b border-slate-200 py-0 pl-6 pr-[68px]"
      contentClassName="p-0"
      titleClassName="text-base sm:text-lg font-bold text-black"
      title={
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xl font-bold leading-6 text-black">
              Notifications
            </p>
            <p className="text-xs sm:text-[13px] font-normal text-black">
              5 unread updates across your estate
            </p>
          </div>
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#155dfc] hover:text-[#0f4fe0] transition-colors cursor-pointer shrink-0"
          >
            <CheckCheck className="size-4" />
            <span>Mark all read</span>
          </button>
        </div>
      }
    >
      <div className="px-6 py-3 shrink-0 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none]!">
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveFilter(tab.value)}
              className={cn(
                "h-7 shrink-0 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
                isActive
                  ? "bg-[#0f172b] text-white"
                  : "bg-slate-100 text-black hover:bg-slate-200/70"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-slate-200 border-b border-slate-200">
        {notifications.map((item) => (
          <NotificationItemCard key={item._id} notification={item} />
        ))}
      </div>
    </ReusableSheet>
  );
};

export default NotificationsSheet;
