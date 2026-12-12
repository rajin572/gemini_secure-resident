import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import AuthOtpInput from "@/Components/Auth/AuthOtpInput";
import { authButtonClassName } from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { OTP_LENGTH, otpSchema } from "@/schemas/otp";
import { useVerifyOtpMutation } from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { setAuthTokens } from "@/utils/authCookies";
import { IAuthTokenData } from "@/types";

interface VerifyNumberViewProps {
  email: string;
  onBack: () => void;
  onVerified: () => void;
}

const VerifyNumberView = ({
  email,
  onBack,
  onVerified,
}: VerifyNumberViewProps) => {
  const [otp, setOtp] = useState("");
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();

  const handleVerify = async () => {
    const parsed = otpSchema.safeParse({ otp });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    const res = await tryCatchWrapper(
      verifyOtp,
      { body: { email, otp: parsed.data.otp, action: "verify_email" } },
      { toastLoadingMessage: "Verifying code..." }
    );
    if (!res?.success) return;

    setAuthTokens(res.data as IAuthTokenData, true);
    onVerified();
  };

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#cbd5e1] hover:text-white transition-colors cursor-pointer mb-4"
        >
          <ArrowLeft className="size-4" />
          <span>Back</span>
        </button>

        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Verify your number
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-[#8ea1be]">
          Enter the {OTP_LENGTH}-digit code we sent to{" "}
          <span className="text-white font-medium">
            {email}
          </span>
        </p>
      </div>

      <AuthOtpInput value={otp} onChange={setOtp} />

      <Button
        type="button"
        onClick={handleVerify}
        className={authButtonClassName}
        disabled={isLoading}
      >
        Verify
      </Button>
    </div>
  );
};

export default VerifyNumberView;
