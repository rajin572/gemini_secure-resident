import { useState } from "react";
import { Clock, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import { authButtonClassName } from "@/Components/Shared/AuthLayout";
// import { useLazyGetActivationStatusQuery } from "@/redux/features/auth/authApi";

interface PendingVerificationViewProps {
  email?: string;
}

const PendingVerificationView = ({ email: _email }: PendingVerificationViewProps) => {
  const router = useNavigate();
  const [lastChecked, setLastChecked] = useState("Just Now");

  // TODO: wire to useLazyGetActivationStatusQuery once the endpoint exists.
  // const [fetchActivationStatus, { isFetching }] = useLazyGetActivationStatusQuery();

  const handleRefreshStatus = async () => {
    // const res = await fetchActivationStatus({ email: _email }).unwrap();
    // if (res?.data?.status === "APPROVED") {
    //   router("/account-activated");
    //   return;
    // }
    setLastChecked("Just Now");
    router("/account-activated");
  };

  return (
    <div className="py-2 text-center">
      <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/15 text-[#f59e0b]">
        <Clock className="size-6" />
      </div>

      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
        Account Pending Verification
      </h2>
      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#8ea1be] max-w-xs mx-auto">
        Your account has been created, but it is currently under review by the
        Operations Team.
      </p>

      <Button
        type="button"
        onClick={handleRefreshStatus}
        className={`${authButtonClassName} mt-6`}
      >
        <RefreshCw className="size-4" />
        <span>Refresh Status</span>
      </Button>

      <p className="mt-4 text-xs text-[#9fb3cf]">
        Last Checked: <span className="text-white font-medium">{lastChecked}</span>
      </p>
    </div>
  );
};

export default PendingVerificationView;
