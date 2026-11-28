import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BellRing,
  Calendar,
  OctagonAlert,
  Users,
  Wallet,
} from "lucide-react";
import { usePanicAlert } from "@/context/PanicAlertContext";
import ReportIncidentModal from "./ReportIncidentModal";
import { cn } from "@/lib/utils";

const QuickActionsCard = () => {
  const navigate = useNavigate();
  const { openPanicModal } = usePanicAlert();
  const [isIncidentOpen, setIsIncidentOpen] = useState(false);

  const actions = [
    {
      label: "Add Visitor",
      icon: Users,
      iconBg: "bg-[#00b65e]",
      cardClassName: "border-slate-200/80 bg-white hover:border-slate-300",
      onClick: () => navigate("/admin/visitors"),
    },
    {
      label: "Pay Dues",
      icon: Wallet,
      iconBg: "bg-[#0d5ef4]",
      cardClassName: "border-slate-200/80 bg-white hover:border-slate-300",
      onClick: () => navigate("/admin/dues"),
    },
    {
      label: "Report Incident",
      icon: OctagonAlert,
      iconBg: "bg-[#eb2222]",
      cardClassName: "border-slate-200/80 bg-white hover:border-slate-300",
      onClick: () => setIsIncidentOpen(true),
    },
    {
      label: "Book Amenity",
      icon: Calendar,
      iconBg: "bg-[#8b3dff]",
      cardClassName: "border-slate-200/80 bg-white hover:border-slate-300",
      onClick: () => navigate("/admin/community"),
    },
    {
      label: "Panic SOS",
      icon: BellRing,
      iconBg: "bg-[#eb2222]",
      cardClassName: "border-red-200 bg-[#fff5f5] hover:border-red-300",
      onClick: openPanicModal,
    },
  ];

  return (
    <>
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <h2 className="text-sm sm:text-base font-bold text-black">
          Quick Actions
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                onClick={action.onClick}
                className={cn(
                  "rounded-2xl border px-4 py-5 flex flex-col items-center justify-center gap-3 transition-all cursor-pointer",
                  action.cardClassName
                )}
              >
                <div
                  className={cn(
                    "flex size-11 items-center justify-center rounded-xl text-white shadow-xs",
                    action.iconBg
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <span className="text-xs font-semibold text-black">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <ReportIncidentModal
        open={isIncidentOpen}
        onOpenChange={setIsIncidentOpen}
      />
    </>
  );
};

export default QuickActionsCard;
