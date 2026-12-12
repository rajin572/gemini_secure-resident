import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { toast } from "sonner";
import AuthLayout, {
  authButtonClassName,
  authSecondaryButtonClassName,
} from "@/Components/Shared/AuthLayout";
import AuthOtpInput from "@/Components/Auth/AuthOtpInput";
import { Button } from "@/Components/ui/button";
import { otpSchema } from "@/schemas/otp";
import {
  useForgetPasswordMutation,
  useVerifyOtpMutation,
} from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { FORGET_EMAIL_KEY, RESET_TOKEN_KEY } from "@/utils/authCookies";
import { IResetTokenData } from "@/types";

const OTPVerify = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const forgottenEmail = Cookies.get(FORGET_EMAIL_KEY) ?? "";

  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const [resendOtp] = useForgetPasswordMutation();

  useEffect(() => {
    if (!forgottenEmail) navigate("/forgot-password", { replace: true });
  }, [forgottenEmail, navigate]);

  const handleOTPSubmit = async () => {
    const parsed = otpSchema.safeParse({ otp });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    const res = await tryCatchWrapper(
      verifyOtp,
      {
        body: {
          email: forgottenEmail,
          otp: parsed.data.otp,
          action: "reset_password",
        },
      },
      { toastLoadingMessage: "Verifying OTP..." },
    );
    if (!res?.success) return;

    const { reset_token } = res.data as IResetTokenData;
    Cookies.set(RESET_TOKEN_KEY, reset_token, { path: "/", expires: 1 });
    setOtp("");
    navigate("/update-password");
  };

  const handleResendOtp = async () => {
    await tryCatchWrapper(
      resendOtp,
      { body: { email: forgottenEmail } },
      { toastLoadingMessage: "Resending OTP..." },
    );
  };

  return (
    <AuthLayout
      cardTitle="Reset Password"
      cardDescription={
        <>
          Enter the 6-digit OTP code sent to{" "}
          <span className="font-medium text-white">{forgottenEmail}</span>
        </>
      }
    >
      <div className="space-y-5">
        <AuthOtpInput
          value={otp}
          onChange={setOtp}
          onResend={handleResendOtp}
        />

        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/sign-in")}
            className={authSecondaryButtonClassName}
          >
            Cancel
          </Button>

          <Button
            onClick={handleOTPSubmit}
            className={authButtonClassName}
            type="button"
            disabled={isLoading}
          >
            <span>Verify OTP</span>
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default OTPVerify;
