import { useNavigate } from "react-router-dom";
import {
  Bell,
  Building2,
  Check,
  ChevronRight,
  ShieldCheck,
  User,
} from "lucide-react";
import { Button } from "@/Components/ui/button";
import { authButtonClassName } from "@/Components/Shared/AuthLayout";

const ACTIVATION_HIGHLIGHTS = [
  {
    title: "Account Activated",
    subtitle: "Your Resident Account is ready",
    icon: User,
  },
  {
    title: "Security Setup Complete",
    subtitle: "Password and biometric login enabled",
    icon: ShieldCheck,
  },
  {
    title: "Community Connected",
    subtitle: "You're now part of your community",
    icon: Building2,
  },
  {
    title: "Notification Enabled",
    subtitle: "Stay informed with real-time updates",
    icon: Bell,
  },
] as const;

const ActivationSuccessView = () => {
  const router = useNavigate();

  return (
    <div className="py-1">
      <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-[#00c875] text-white shadow-lg shadow-[#00c875]/25">
        <Check className="size-7 stroke-[2.75]" />
      </div>

      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          You&apos;re All Set!
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-[#8ea1be]">
          Your GeminiSecure Resident Portal is ready to use
        </p>
      </div>

      <div className="rounded-xl border border-[#1d2e4e] bg-[#0e1b33]/70 divide-y divide-[#1d2e4e] mb-6">
        {ACTIVATION_HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-center gap-3.5 px-4 py-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#1f3b6e] bg-[#10254a] text-[#3b82f6]">
                <Icon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-[13px] font-semibold text-white">
                  {item.title}
                </p>
                <p className="text-[11px] text-[#8ea1be] mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <Button
        type="button"
        onClick={() => router("/admin/overview")}
        className={authButtonClassName}
      >
        <span>Go to Homepage</span>
        <ChevronRight className="size-4" />
      </Button>
    </div>
  );
};

export default ActivationSuccessView;
