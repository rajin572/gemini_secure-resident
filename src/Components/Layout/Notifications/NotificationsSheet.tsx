import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCheck } from "lucide-react";
import ReusableSheet from "@/Components/ui/CustomUi/ReuseableSheet";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import NotificationItemCard from "./NotificationItemCard";
import {
  INotification,
  INotificationCounts,
  INotificationPayload,
  TNotificationByTypeFilter,
} from "@/types";
import {
  useDeleteAllNotificationsMutation,
  useDeleteNotificationMutation,
  useGetNotificationsByTypeQuery,
  useGetNotificationsQuery,
  useGetUnreadNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
  useMarkNotificationUnreadMutation,
} from "@/redux/features/notification/notificationApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;

type TNotificationTab = "all" | TNotificationByTypeFilter;

const FILTER_TABS: Array<{
  label: string;
  value: TNotificationTab;
  countKey: keyof INotificationCounts;
}> = [
  { label: "All", value: "all", countKey: "all" },
  { label: "Unread", value: "unread", countKey: "unread" },
  { label: "Notices", value: "notice", countKey: "notices" },
  { label: "Visitors", value: "visitor", countKey: "visitors" },
  { label: "Amenities", value: "amenity", countKey: "amenities" },
  { label: "Dues", value: "dues", countKey: "dues" },
  { label: "Security", value: "security", countKey: "security" },
];

const getNotificationRoute = ({ type, data }: INotificationPayload) => {
  switch (type) {
    case "notice":
      return "/admin/community?tab=notices";
    case "amenity":
      return "/admin/community?tab=amenities";
    case "maintenance":
      return data?.maintenance_id
        ? `/admin/maintenance/${data.maintenance_id}`
        : "/admin/maintenance";
    case "dues":
      return "/admin/dues";
    case "visitor":
      return "/admin/visitors";
    default:
      return null;
  }
};

interface NotificationsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const NotificationsSheet = ({
  open,
  onOpenChange,
}: NotificationsSheetProps) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TNotificationTab>("all");
  const [perPage, setPerPage] = useState(PAGE_SIZE);
  const [isClearAllOpen, setIsClearAllOpen] = useState(false);

  const typeFilter =
    activeTab === "all" || activeTab === "unread" ? undefined : activeTab;

  const byTypeQuery = useGetNotificationsByTypeQuery(
    { type: typeFilter ?? "unread", per_page: typeFilter ? perPage : 1 },
    { skip: !open, refetchOnMountOrArgChange: true }
  );
  const allQuery = useGetNotificationsQuery(
    { per_page: perPage },
    { skip: !open || activeTab !== "all", refetchOnMountOrArgChange: true }
  );
  const unreadQuery = useGetUnreadNotificationsQuery(
    { per_page: perPage },
    { skip: !open || activeTab !== "unread", refetchOnMountOrArgChange: true }
  );

  const [markRead] = useMarkNotificationReadMutation();
  const [markUnread] = useMarkNotificationUnreadMutation();
  const [markAllRead, { isLoading: isMarkingAll }] =
    useMarkAllNotificationsReadMutation();
  const [deleteNotification] = useDeleteNotificationMutation();
  const [deleteAll, { isLoading: isDeletingAll }] =
    useDeleteAllNotificationsMutation();

  const listQuery =
    activeTab === "all"
      ? { result: allQuery.data?.data, current: allQuery.currentData?.data }
      : activeTab === "unread"
        ? {
            result: unreadQuery.data?.data,
            current: unreadQuery.currentData?.data,
          }
        : {
            result: byTypeQuery.data?.data?.notifications,
            current: byTypeQuery.currentData?.data?.notifications,
          };
  const isListFetching =
    activeTab === "all"
      ? allQuery.isFetching
      : activeTab === "unread"
        ? unreadQuery.isFetching
        : byTypeQuery.isFetching;

  const page = listQuery.current ?? listQuery.result;
  const notifications = page?.data ?? [];
  const hasMore = !!page && page.current_page < page.last_page;
  const showSpinner = isListFetching && !listQuery.current && perPage === PAGE_SIZE;

  const counts = byTypeQuery.data?.data?.counts;
  const unreadCount = counts?.unread ?? 0;
  const hasAny = (counts?.all ?? notifications.length) > 0;

  const handleTabChange = (tab: TNotificationTab) => {
    setActiveTab(tab);
    setPerPage(PAGE_SIZE);
  };

  const handleOpen = (notification: INotification) => {
    if (!notification.read_at) {
      tryCatchWrapper(
        markRead,
        { params: { id: notification.id } },
        { showToast: false }
      );
    }
    const route = getNotificationRoute(notification.data);
    if (route) {
      onOpenChange(false);
      navigate(route);
    }
  };

  const handleToggleRead = async (notification: INotification) => {
    await tryCatchWrapper(
      notification.read_at ? markUnread : markRead,
      { params: { id: notification.id } },
      { toastLoadingMessage: "Updating notification..." }
    );
  };

  const handleDelete = async (notification: INotification) => {
    await tryCatchWrapper(
      deleteNotification,
      { params: { id: notification.id } },
      { toastLoadingMessage: "Deleting notification..." }
    );
  };

  const handleMarkAllRead = async () => {
    await tryCatchWrapper(markAllRead, undefined, {
      toastLoadingMessage: "Marking all as read...",
    });
  };

  const handleClearAll = async () => {
    const res = await tryCatchWrapper(deleteAll, undefined, {
      toastLoadingMessage: "Clearing notifications...",
    });
    if (res?.success) setIsClearAllOpen(false);
  };

  return (
    <>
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
                {unreadCount > 0
                  ? `${unreadCount} unread update${unreadCount === 1 ? "" : "s"} across your estate`
                  : "You're all caught up"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0 || isMarkingAll}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#155dfc] hover:text-[#0f4fe0] transition-colors cursor-pointer shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCheck className="size-4" />
              <span>Mark all read</span>
            </button>
          </div>
        }
      >
        <div className="px-6 py-3 shrink-0 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none]!">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => handleTabChange(tab.value)}
                className={cn(
                  "h-7 shrink-0 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
                  isActive
                    ? "bg-[#0f172b] text-white"
                    : "bg-slate-100 text-black hover:bg-slate-200/70"
                )}
              >
                {tab.label}
                {counts && ` (${counts[tab.countKey]})`}
              </button>
            );
          })}
        </div>

        {showSpinner ? (
          <div className="py-20 flex justify-center">
            <SpinLoader />
          </div>
        ) : notifications.length === 0 ? (
          <div className="py-10 text-center text-black text-sm">
            No notifications found.
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border-b border-slate-200">
            {notifications.map((item) => (
              <NotificationItemCard
                key={item.id}
                notification={item}
                onOpen={handleOpen}
                onToggleRead={handleToggleRead}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {!showSpinner && (hasMore || hasAny) && (
          <div className="flex items-center justify-between gap-3 px-6 py-4">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setPerPage((value) => value + PAGE_SIZE)}
                disabled={isListFetching}
                className="text-xs sm:text-sm font-semibold text-[#155dfc] hover:text-[#0f4fe0] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isListFetching ? "Loading..." : "Load more"}
              </button>
            ) : (
              <span />
            )}
            {hasAny && (
              <button
                type="button"
                onClick={() => setIsClearAllOpen(true)}
                className="text-xs sm:text-sm font-semibold text-[#e7000b] hover:text-[#c10007] cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>
        )}
      </ReusableSheet>

      <ConfirmModal<null>
        open={isClearAllOpen}
        onCancel={() => setIsClearAllOpen(false)}
        currentRecord={null}
        onConfirm={handleClearAll}
        loading={isDeletingAll}
        title="Clear All Notifications"
        description="Are you sure you want to delete all notifications? This cannot be undone."
        confirmText="Clear All"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        tone="light"
      />
    </>
  );
};

export default NotificationsSheet;
