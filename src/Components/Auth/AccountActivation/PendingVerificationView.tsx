import { useEffect } from "react";
import { Clock, RefreshCw } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { Button } from "@/Components/ui/button";
import { authButtonClassName } from "@/Components/Shared/AuthLayout";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import useUserData from "@/hooks/useUserData";
import { cn } from "@/lib/utils";

const PendingVerificationView = () => {
  const router = useNavigate();
  const user = useUserData();
  const { data, isFetching, fulfilledTimeStamp, refetch } = useGetMeQuery(
    undefined,
    { skip: !user, refetchOnMountOrArgChange: true }
  );

  const isVerified = Boolean(data?.data?.resident?.is_verified);

  useEffect(() => {
    if (isVerified) router("/account-activated", { replace: true });
  }, [isVerified, router]);

  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }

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
        onClick={() => refetch()}
        disabled={isFetching}
        className={`${authButtonClassName} mt-6`}
      >
        <RefreshCw className={cn("size-4", isFetching && "animate-spin")} />
        <span>Refresh Status</span>
      </Button>

      <p className="mt-4 text-xs text-[#9fb3cf]">
        Last Checked:{" "}
        <span className="text-white font-medium">
          {fulfilledTimeStamp
            ? dayjs(fulfilledTimeStamp).format("hh:mm:ss A")
            : "—"}
        </span>
      </p>
    </div>
  );
};

export default PendingVerificationView;
