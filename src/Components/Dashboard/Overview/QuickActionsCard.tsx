import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  OctagonAlert,
  Siren,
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
      iconBg: "bg-[#00a859]",
      cardClassName: "border-slate-200/80 bg-white hover:border-slate-300",
      onClick: () => navigate("/admin/visitors"),
    },
    {
      label: "Pay Dues",
      icon: Wallet,
      iconBg: "bg-[#0e5cff]",
      cardClassName: "border-slate-200/80 bg-white hover:border-slate-300",
      onClick: () => navigate("/admin/dues"),
    },
    {
      label: "Report Incident",
      icon: OctagonAlert,
      iconBg: "bg-[#ef2b2d]",
      cardClassName: "border-slate-200/80 bg-white hover:border-slate-300",
      onClick: () => setIsIncidentOpen(true),
    },
    {
      label: "Book Amenity",
      icon: CalendarDays,
      iconBg: "bg-[#7c3aed]",
      cardClassName: "border-slate-200/80 bg-white hover:border-slate-300",
      onClick: () => navigate("/admin/community"),
    },
    {
      label: "Panic SOS",
      icon: Siren,
      iconBg: "bg-[#ef2b2d]",
      cardClassName: "border-red-200 bg-[#fff9f9] hover:border-red-300",
      onClick: openPanicModal,
    },
  ];

  return (
    <>
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-2xs space-y-4">
        <h2 className="text-base font-bold text-black">
          Quick Actions
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                onClick={action.onClick}
                className={cn(
                  "h-28 rounded-xl border px-3 flex flex-col items-center justify-center gap-3 transition-all cursor-pointer",
                  action.cardClassName
                )}
              >
                <div
                  className={cn(
                    "flex size-[52px] items-center justify-center rounded-2xl text-white shadow-xs",
                    action.iconBg
                  )}
                >
                  <Icon className="size-6" />
                </div>
                <span className="text-sm font-semibold text-black">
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
