import { LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../ui/sidebar";
import { IJwtPayload } from "@/types";
import Cookies from "js-cookie";
import { getImageUrl } from "@/helpers/config/envConfig";
import { useNavigate } from "react-router-dom";

export function NavUser({ user }: { user: IJwtPayload | null }) {
  const serverUrl = getImageUrl();
  const { isMobile } = useSidebar();
  const navigate = useNavigate();

  const fullName = user?.fullName || "Jhon Doe";
  const email = user?.email || "jhon.doe@example.com";

  const avatarFallback =
    fullName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "JD";

  const handleLogout = () => {
    Cookies.remove("gemini_secure_community_accessToken");
    navigate("/sign-in", { replace: true });
    window.location.reload();
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="h-12 px-2.5 rounded-xl border border-white/10 bg-[#0b1b38] transition-colors hover:bg-[#11264b] data-[state=open]:bg-[#11264b] cursor-pointer w-full"
            >
              <Avatar className="size-8 rounded-full border border-white/30 bg-[#102447] shrink-0">
                {user?.profileImage && (
                  <AvatarImage
                    src={serverUrl + user.profileImage}
                    alt={fullName}
                  />
                )}
                <AvatarFallback className="rounded-full bg-[#102447] text-white font-bold text-xs">
                  {avatarFallback}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-start text-xs leading-tight min-w-0">
                <span className="truncate font-semibold text-white">
                  {fullName}
                </span>
                <span className="truncate text-[10px] text-white mt-0.5">
                  Lot 125 · Phase 1
                </span>
              </div>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-60 rounded-xl bg-[#0b172a] border border-white/10 p-2 shadow-2xl text-white"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
          >
            <DropdownMenuLabel className="p-1 font-normal">
              <div className="flex items-center gap-2.5 px-1 py-1 text-start text-sm">
                <Avatar className="size-8 rounded-full bg-white/10 border border-white/10 shrink-0">
                  {user?.profileImage && (
                    <AvatarImage
                      src={serverUrl + user.profileImage}
                      alt={fullName}
                    />
                  )}
                  <AvatarFallback className="rounded-full bg-white/10 text-white font-bold text-xs">
                    {avatarFallback}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-start text-sm leading-tight min-w-0">
                  <span className="truncate font-semibold text-white">
                    {fullName}
                  </span>
                  <span className="truncate text-xs text-white">
                    {email}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-white/10 my-1.5" />

            <DropdownMenuItem
              className="cursor-pointer text-[#e53935] hover:text-[#ef5350] hover:bg-[#e53935]/10 rounded-lg px-2.5 py-2 flex items-center gap-2 text-sm font-medium transition-colors"
              onClick={handleLogout}
            >
              <LogOut className="size-4 text-[#e53935]" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
