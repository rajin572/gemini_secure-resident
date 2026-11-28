import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import AuthOtpInput from "@/Components/Auth/AuthOtpInput";
import { authButtonClassName } from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { OTP_LENGTH, otpSchema } from "@/schemas/otp";
// import {
//   useVerifyActivationOtpMutation,
//   useResendForgetOTPMutation,
// } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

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
  const [otp, setOtp] = useState("482915");

  // TODO: wire to useVerifyActivationOtpMutation & useResendForgetOTPMutation once endpoints exist.
  // const [verifyActivationOtp] = useVerifyActivationOtpMutation();
  // const [resendOtp] = useResendForgetOTPMutation();

  const handleVerify = async () => {
    const parsed = otpSchema.safeParse({ otp });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    // const res = await tryCatchWrapper(
    //   verifyActivationOtp,
    //   { body: { otp: parsed.data.otp, email } },
    //   { toastLoadingMessage: "Verifying code..." }
    // );
    // if (res?.success) {
    //   onVerified();
    // }
    onVerified();
  };

  const handleResend = async () => {
    // await tryCatchWrapper(
    //   resendOtp,
    //   { body: { purpose: "account-activation", email } },
    //   { toastLoadingMessage: "Resending code..." }
    // );
    toast.success("Verification code resent");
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
            {email || "example@gmail.com"}
          </span>
        </p>
      </div>

      <AuthOtpInput value={otp} onChange={setOtp} onResend={handleResend} />

      <Button
        type="button"
        onClick={handleVerify}
        className={authButtonClassName}
      >
        Verify
      </Button>
    </div>
  );
};

export default VerifyNumberView;
