import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "../ui/sidebar";
import { NavGroup } from "./nav-group";
import { NavUser } from "./nav-user";
import { adminRoutes } from "@/Routes/admin.route";
import useUserData from "@/hooks/useUserData";
import { IJwtPayload } from "@/types";
import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { usePanicAlert } from "@/context/PanicAlertContext";

export function AppSidebar() {
  const liveUser = useUserData();
  const { openPanicModal } = usePanicAlert();

  const userData: IJwtPayload = liveUser ?? {
    userId: "1",
    fullName: "Jhon Doe",
    email: "jhon.doe@example.com",
    role: "Resident",
    phone: "+1 876 555-0100",
    profileImage: null,
  };

  return (
    <Sidebar
      collapsible="icon"
      variant="sidebar"
      className="border-r border-white/10 select-none"
    >
      <SidebarHeader className="h-14 justify-center border-b border-white/10 px-5 py-0 sm:h-16 group-data-[collapsible=icon]:px-2">
        <Link
          to="/admin/overview"
          aria-label="GeminiSecure Resident home"
          className="flex items-center group-data-[collapsible=icon]:justify-center"
        >
          <BrandLogo />
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-3 py-5 overflow-x-hidden">
        {adminRoutes?.map((props, index) => (
          <NavGroup key={props.title || `nav-group-${index}`} {...props} />
        ))}
      </SidebarContent>

      <SidebarFooter className="p-3 pt-2 space-y-2.5 border-t border-white/10">
        <button
          type="button"
          onClick={openPanicModal}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#ef2b2d] hover:bg-[#d92022] text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer group-data-[collapsible=icon]:px-0"
        >
          <ShieldAlert className="size-4 shrink-0" />
          <span className="group-data-[collapsible=icon]:hidden">Panic SOS</span>
        </button>

        <NavUser user={userData} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
