import {
  Bell,
  Calendar,
  CreditCard,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";

interface PortalOverviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const OVERVIEW_MODULES = [
  {
    title: "Community Notices",
    description: "Instant estate alerts, roadworks, and board announcements.",
    icon: Bell,
    colorClass: "bg-[#f59e0b]/15 text-[#f59e0b]",
  },
  {
    title: "Emergency Panic Dispatch",
    description: "One-tap encrypted GPS telemetry routed to 24/7 gate patrol.",
    icon: ShieldAlert,
    colorClass: "bg-[#ef4444]/15 text-[#ef4444]",
  },
  {
    title: "Maintenance & Dues",
    description: "View monthly HOA statements, receipts, and payment history.",
    icon: CreditCard,
    colorClass: "bg-[#10b981]/15 text-[#10b981]",
  },
  {
    title: "Visitor & Gate Passes",
    description: "Pre-authorize guests, deliveries, and recurring contractors.",
    icon: Users,
    colorClass: "bg-[#2563eb]/15 text-[#3b82f6]",
  },
  {
    title: "Amenity Reservations",
    description: "Book clubhouse, pool deck, and sports court time slots.",
    icon: Calendar,
    colorClass: "bg-[#8b5cf6]/15 text-[#a78bfa]",
  },
];

const PortalOverviewModal = ({
  open,
  onOpenChange,
}: PortalOverviewModalProps) => {
  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[520px]"
      className="bg-[#0b172a] border border-[#1a2744] text-white rounded-2xl p-6"
      title={
        <div className="flex items-center gap-2.5 text-left">
          <div className="flex size-9 items-center justify-center rounded-xl bg-secondary-color/15 text-secondary-color">
            <ShieldCheck className="size-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              GeminiSecure Resident Portal
            </h3>
            <p className="text-xs font-normal text-secondbase-color">
              Phoenix Park Village 1 · St. Catherine
            </p>
          </div>
        </div>
      }
      footer={
        <Button
          type="button"
          onClick={() => onOpenChange(false)}
          className="w-full h-10 bg-secondary-color hover:bg-secondary-color/90 text-white rounded-xl font-semibold"
        >
          Got It
        </Button>
      }
    >
      <div className="space-y-3 pt-1">
        {OVERVIEW_MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.title}
              className="flex items-start gap-3 rounded-xl border border-[#1a2744] bg-[#0f1d36]/60 p-3.5"
            >
              <div
                className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${mod.colorClass}`}
              >
                <Icon className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{mod.title}</p>
                <p className="text-xs text-secondbase-color mt-0.5">
                  {mod.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </ReuseableModal>
  );
};

export default PortalOverviewModal;
