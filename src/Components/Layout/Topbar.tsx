import { useState } from "react";
import { Bell, ShieldAlert } from "lucide-react";
import { useLocation } from "react-router-dom";
import { SidebarTrigger } from "../ui/sidebar";
import { usePanicAlert } from "@/context/PanicAlertContext";
import NotificationsSheet from "./Notifications/NotificationsSheet";
import { useGetMaintenanceDetailsQuery } from "@/redux/features/maintenance/maintenanceApi";
import { useGetUnreadNotificationCountQuery } from "@/redux/features/notification/notificationApi";
import { getBreadcrumb } from "./breadcrumbs";
import { useBreadcrumbDetailValue } from "@/hooks/useBreadcrumbDetail";

const Topbar = () => {
  const { pathname, search } = useLocation();
  const { openPanicModal } = usePanicAlert();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const breadcrumb = getBreadcrumb(pathname, search);
  const maintenanceId = pathname.match(/^\/admin\/maintenance\/(\d+)$/)?.[1];
  const { data: maintenanceData } = useGetMaintenanceDetailsQuery(
    maintenanceId ?? "",
    { skip: !maintenanceId }
  );
  const breadcrumbDetail = useBreadcrumbDetailValue();
  const { parent } = breadcrumb;
  const baseChild = maintenanceData?.data?.ticket_number ?? breadcrumb.child;
  const child =
    baseChild && breadcrumbDetail
      ? `${baseChild} / ${breadcrumbDetail}`
      : baseChild;

  const { data: unreadCountData } = useGetUnreadNotificationCountQuery(
    undefined,
    { pollingInterval: 60_000 }
  );
  const unreadCount = unreadCountData?.data?.unread_count ?? 0;
  const hasUnread = unreadCount !== 0 && unreadCount !== "0";

  return (
    <>
      <div className="flex items-center justify-between w-full gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <SidebarTrigger className="md:hidden text-black hover:bg-slate-100 hover:text-black" />
          <div className="flex items-center gap-2 text-xs sm:text-sm truncate">
            <span className="hidden text-black truncate sm:inline">
              Phoenix Park Village 1
            </span>
            <span className="hidden text-slate-400 sm:inline">/</span>
            <span className="font-semibold text-[#0a2560] truncate">
              {[parent, child].filter(Boolean).join(" / ")}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsNotificationsOpen(true)}
            aria-label="Open notifications"
            className="relative flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-black hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Bell className="size-4" />
            {hasUnread && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-[#ef4444] text-[10px] font-bold text-white shadow-xs">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openPanicModal}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#eb2222] hover:bg-[#d11919] px-3.5 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
          >
            <ShieldAlert className="size-3.5" />
            <span>Panic SOS</span>
          </button>
        </div>
      </div>

      <NotificationsSheet
        open={isNotificationsOpen}
        onOpenChange={setIsNotificationsOpen}
      />
    </>
  );
};

export default Topbar;
