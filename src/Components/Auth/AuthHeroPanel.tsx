import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  Calendar,
  CreditCard,
  ShieldAlert,
  Users,
} from "lucide-react";
import { AllImages } from "@/assets/AllImages";
import PortalOverviewModal from "@/Components/Auth/PortalOverviewModal";

const HERO_FEATURES = [
  {
    label: "Notices",
    icon: Bell,
    bgClassName: "bg-[#f59e0b]",
    description: "Instant estate broadcasts, gate alerts, and community announcements.",
  },
  {
    label: "Panic",
    icon: ShieldAlert,
    bgClassName: "bg-[#ef4444]",
    description: "One-tap encrypted emergency dispatch directly to 24/7 gatehouse security.",
  },
  {
    label: "Dues",
    icon: CreditCard,
    bgClassName: "bg-[#10b981]",
    description: "View monthly maintenance statements and settle community dues online.",
  },
  {
    label: "Visitors",
    icon: Users,
    bgClassName: "bg-[#2563eb]",
    description: "Pre-authorize guests, vendors, and deliveries with digital gate passes.",
  },
  {
    label: "Amenities",
    icon: Calendar,
    bgClassName: "bg-[#8b5cf6]",
    description: "Reserve clubhouse spaces, courts, and community facilities effortlessly.",
  },
] as const;

const AuthHeroPanel = () => {
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);

  return (
    <aside className="relative flex min-h-[520px] lg:min-h-screen w-full flex-col justify-between overflow-hidden bg-[#061124] p-7 sm:p-10 lg:p-11">
      <img
        src={AllImages.authHeroBg}
        alt="Phoenix Park Village 1 gated entrance"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041024]/80 via-[#041024]/55 to-[#030b1a]/95" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040e20]/85 via-[#040e20]/45 to-transparent" />

      <header className="relative z-10 flex items-center justify-between">
        <Link
          to="/sign-in"
          className="inline-flex rounded-2xl border border-white/15 bg-[#050d1d] shadow-lg shadow-black/50 overflow-hidden size-[74px] sm:size-[82px]"
          aria-label="GeminiSecure Resident"
        >
          <img
            src={AllImages.geminiSecureLogo}
            alt="GeminiSecure Resident"
            className="h-full w-full object-cover scale-[1.2]"
          />
        </Link>

        <button
          type="button"
          onClick={() => setIsOverviewOpen(true)}
          className="text-xs sm:text-sm font-medium text-[#7fb2ff] hover:text-white transition-colors cursor-pointer"
        >
          Portal Overview
        </button>
      </header>

      <div className="relative z-10 mt-14 lg:mt-auto space-y-6">
        <div className="space-y-3 max-w-md">
          <p className="text-xs sm:text-[13px] font-medium text-[#eab308]">
            Phoenix Park Village 1 · St. Catherine
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] text-white">
            A Safer Community
            <br />
            Starts With You.
          </h1>
          <p className="text-xs sm:text-sm leading-relaxed text-[#cbd5e1]">
            Your community security and management platform. Manage visitors, pay
            fees, report incidents, and stay connected — all in one web portal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
          {HERO_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.label} className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex size-11 sm:size-12 items-center justify-center rounded-xl text-white shadow-lg shadow-black/30 ${feature.bgClassName}`}
                >
                  <Icon className="size-5" />
                </div>
                <span className="text-[11px] font-medium text-white/90">
                  {feature.label}
                </span>
              </div>
            );
          })}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs">
          <span className="text-[#8d9eb8]">
            24/7 Gatehouse Intercom &amp; Guard Dispatch
          </span>
          <Link
            to="/admin/overview"
            className="inline-flex items-center gap-1 font-medium text-[#3b82f6] hover:text-[#60a5fa] transition-colors"
          >
            Enter Demo Portal (Lot 125)
            <ArrowRight className="size-3.5" />
          </Link>
        </footer>
      </div>

      <PortalOverviewModal
        open={isOverviewOpen}
        onOpenChange={setIsOverviewOpen}
      />
    </aside>
  );
};

export default AuthHeroPanel;
