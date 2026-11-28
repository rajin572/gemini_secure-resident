import OTPInput from "react-otp-input";
import { OTP_LENGTH } from "@/schemas/otp";

interface AuthOtpInputProps {
  value: string;
  onChange: (value: string) => void;
  onResend?: () => void;
  resendLabel?: string;
}

const AuthOtpInput = ({
  value,
  onChange,
  onResend,
  resendLabel = "Resend",
}: AuthOtpInputProps) => {
  return (
    <div className="space-y-2.5">
      <div className="flex justify-center">
        <OTPInput
          value={value}
          onChange={onChange}
          numInputs={OTP_LENGTH}
          inputType="tel"
          containerStyle="grid grid-cols-6 gap-2 sm:gap-2.5 w-full"
          inputStyle="!w-full h-12 sm:h-[52px] text-lg font-semibold !bg-[#12203b] border !border-[#223456] focus:!border-secondary-color outline-none rounded-xl !text-white transition-colors"
          renderInput={(props) => <input {...props} />}
        />
      </div>

      {onResend && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onResend}
            className="text-xs sm:text-sm font-medium text-[#2563eb] hover:text-[#60a5fa] transition-colors cursor-pointer"
          >
            {resendLabel}
          </button>
        </div>
      )}
    </div>
  );
};

export default AuthOtpInput;
