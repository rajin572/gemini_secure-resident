import { useState } from "react";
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
// import {
//   useForgetOtpVerifyMutation,
//   useResendForgetOTPMutation,
// } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const OTPVerify = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const forgottenEmail =
    JSON.parse(Cookies.get("gemini_secure_community_forgetEmail") || "null") ??
    "example@gmail.com";

  // TODO: wire to useForgetOtpVerifyMutation and useResendForgetOTPMutation once the endpoints are connected.
  // const [otpMatch] = useForgetOtpVerifyMutation();
  // const [resendOtp] = useResendForgetOTPMutation();

  const handleOTPSubmit = async () => {
    if (otp.length > 0) {
      const parsed = otpSchema.safeParse({ otp });
      if (!parsed.success) {
        toast.error(parsed.error.issues[0].message);
        return;
      }
    }

    // const res = await tryCatchWrapper(
    //   otpMatch,
    //   { body: { otp } },
    //   { toastLoadingMessage: "Verifying OTP..." }
    // );
    // if (res?.statusCode === 200) {
    //   Cookies.remove("gemini_secure_community_forgetToken");
    //   Cookies.remove("gemini_secure_community_forgetEmail");
    //   Cookies.set("gemini_secure_community_forgetOtpMatchToken", res.data, {
    //     path: "/",
    //     expires: 1,
    //   });
    //   setOtp("");
    //   navigate("/update-password");
    // }
    setOtp("");
    navigate("/update-password");
  };

  const handleResendOtp = async () => {
    // await tryCatchWrapper(
    //   resendOtp,
    //   { body: { purpose: "forget-password" } },
    //   { toastLoadingMessage: "Resending OTP..." }
    // );
    toast.success(`Verification code resent to ${forgottenEmail}`);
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
