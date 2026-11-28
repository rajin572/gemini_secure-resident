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
import { AllImages } from "@/assets/AllImages";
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
      className="border-r border-[#0f2142] bg-[#05132b] select-none"
    >
      <SidebarHeader className="px-4 pt-4 pb-3">
        <Link
          to="/admin/overview"
          className="flex items-center gap-2.5 group-data-[collapsible=icon]:justify-center"
        >
          <span className="inline-flex size-9 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#081734]">
            <img
              src={AllImages.geminiSecureLogo}
              alt="GeminiSecure Resident"
              className="h-full w-full object-cover scale-[1.2]"
            />
          </span>
          <span className="flex flex-col whitespace-nowrap group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-bold tracking-tight leading-tight text-white">
              Gemini<span className="text-[#ef4444]">Secure</span>
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.28em] leading-none text-white mt-0.5">
              RESIDENT
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-3 py-2 overflow-x-hidden">
        {adminRoutes?.map((props, index) => (
          <NavGroup key={props.title || `nav-group-${index}`} {...props} />
        ))}
      </SidebarContent>

      <SidebarFooter className="p-3 pt-2 space-y-2.5 border-t border-white/10">
        <button
          type="button"
          onClick={openPanicModal}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#eb2222] hover:bg-[#d11919] text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer group-data-[collapsible=icon]:px-0"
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
