import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AuthLayout, {
  authButtonClassName,
  authInputClassName,
  authLabelClassName,
  authSecondaryButtonClassName,
} from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FieldGroup } from "@/Components/ui/field";
import useUserData from "@/hooks/useUserData";
import {
  forgetPasswordSchema,
  ForgetPasswordFormValues,
} from "@/schemas/forgetPassword";
// import { useForgetPasswordMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";
// import Cookies from "js-cookie";

const ForgotPassword = () => {
  const form = useForm<ForgetPasswordFormValues>({
    resolver: zodResolver(forgetPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const navigate = useNavigate();
  const userExist = useUserData();

  // TODO: wire to useForgetPasswordMutation once the endpoint is connected.
  // const [forgetPassword] = useForgetPasswordMutation();

  useEffect(() => {
    if (userExist?.role === "admin") {
      navigate("/", { replace: true });
    }
  }, [navigate, userExist]);

  const onFinish = async (_data: ForgetPasswordFormValues) => {
    // const res = await tryCatchWrapper(
    //   forgetPassword,
    //   { body: _data },
    //   { toastLoadingMessage: "Sending OTP..." }
    // );
    // if (res?.statusCode === 200) {
    //   form.reset();
    //   Cookies.remove("gemini_secure_community_forgetOtpMatchToken");
    //   Cookies.set("gemini_secure_community_forgetToken", res.data.forgetToken, {
    //     path: "/",
    //     expires: 1,
    //   });
    //   Cookies.set(
    //     "gemini_secure_community_forgetEmail",
    //     JSON.stringify(_data.email),
    //     {
    //       path: "/",
    //       expires: 1,
    //     }
    //   );
    //   navigate("/forgot-password/otp-verify");
    // }
    form.reset();
    navigate("/forgot-password/otp-verify");
  };

  return (
    <AuthLayout
      cardTitle="Reset Password"
      cardDescription="Enter your registered mobile or email to receive a verification passcode."
    >
      <ReuseableForm form={form} onSubmit={onFinish}>
        <FieldGroup className="gap-5">
          <FormInput
            control={form.control}
            name="email"
            label="Email Address"
            labelClassName={authLabelClassName}
            placeholder="example@gmail.com"
            inputClassName={authInputClassName}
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

            <Button className={authButtonClassName} type="submit">
              <span>Get OTP</span>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </FieldGroup>
      </ReuseableForm>
    </AuthLayout>
  );
};

export default ForgotPassword;
