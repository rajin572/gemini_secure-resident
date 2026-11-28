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
      width="sm:max-w-[430px] w-full"
      className="bg-white text-black border-l border-slate-200 gap-0"
      headerClassName="px-5 pt-5 pb-3.5 border-b border-slate-100 pr-11"
      contentClassName="p-0"
      titleClassName="text-base sm:text-lg font-bold text-black"
      title={
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-base sm:text-lg font-bold text-black">
              Notifications
            </p>
            <p className="text-xs font-normal text-black mt-0.5">
              5 unread updates across your estate
            </p>
          </div>
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] hover:text-[#1d4ed8] transition-colors cursor-pointer shrink-0 mt-0.5"
          >
            <CheckCheck className="size-3.5" />
            <span>Mark all read</span>
          </button>
        </div>
      }
    >
      <div className="px-5 py-3 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto">
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveFilter(tab.value)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer",
                isActive
                  ? "bg-[#0b172a] text-white"
                  : "bg-slate-100 text-black hover:bg-slate-200/70"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-slate-100">
        {notifications.map((item) => (
          <NotificationItemCard key={item._id} notification={item} />
        ))}
      </div>
    </ReusableSheet>
  );
};

export default NotificationsSheet;
