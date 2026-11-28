import { CSSProperties } from "react";
import { Outlet } from "react-router-dom";
import { SidebarProvider } from "../ui/sidebar";
import { AppSidebar } from "../Shared/app-sidebar";
import Container from "../ui/CustomUi/Container";
import Topbar from "./Topbar";
import { PanicAlertProvider } from "@/context/PanicAlertContext";
import PanicAlertModal from "./PanicAlert/PanicAlertModal";

const DashboardLayoutInner = () => {
  return (
    <SidebarProvider
      style={{ "--sidebar-width": "15rem" } as CSSProperties}
      className="bg-[#f5f7fb] text-black"
    >
      <AppSidebar />
      <main className="w-full min-w-0 relative flex flex-col min-h-screen bg-[#f5f7fb] text-black">
        <header className="h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between border-b border-slate-200/80 w-full bg-white z-20 sticky top-0">
          <Topbar />
        </header>
        <div className="flex-1">
          <Container>
            <Outlet />
          </Container>
        </div>
      </main>

      <PanicAlertModal />
    </SidebarProvider>
  );
};

export default function DashboardLayout() {
  return (
    <PanicAlertProvider>
      <DashboardLayoutInner />
    </PanicAlertProvider>
  );
}
