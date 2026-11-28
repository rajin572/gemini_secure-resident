import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight } from "lucide-react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import AuthLayout, {
  authButtonClassName,
  authInputClassName,
  authLabelClassName,
  authPasswordToggleClassName,
  authSecondaryButtonClassName,
} from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FieldGroup } from "@/Components/ui/field";
import useUserData from "@/hooks/useUserData";
import {
  changePasswordSchema,
  ChangePasswordFormValues,
} from "@/schemas/changePassword";
// import { useResetPasswordMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const UpdatePassword = () => {
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const navigate = useNavigate();
  const userExist = useUserData();

  // TODO: wire to useResetPasswordMutation once the endpoint is connected.
  // const [resetPassword] = useResetPasswordMutation();

  useEffect(() => {
    if (userExist?.role === "admin") {
      navigate("/", { replace: true });
    }
  }, [navigate, userExist]);

  const onFinish = async (_data: ChangePasswordFormValues) => {
    // const value = {
    //   newPassword: _data.password,
    //   confirmPassword: _data.confirmPassword,
    // };
    // const res = await tryCatchWrapper(
    //   resetPassword,
    //   { body: value },
    //   { toastLoadingMessage: "Resetting password..." }
    // );
    // if (res?.statusCode === 200) {
    //   form.reset();
    //   Cookies.remove("gemini_secure_community_forgetOtpMatchToken");
    //   navigate("/sign-in");
    // }
    form.reset();
    Cookies.remove("gemini_secure_community_forgetOtpMatchToken");
    navigate("/sign-in");
  };

  return (
    <AuthLayout
      cardTitle="Reset Password"
      cardDescription={
        <span className="text-[#11c186] font-medium">
          Identity verified! Create a secure new password for your account.
        </span>
      }
    >
      <ReuseableForm form={form} onSubmit={onFinish}>
        <FieldGroup className="gap-4">
          <FormPassword
            control={form.control}
            name="password"
            label="New Password"
            labelClassName={authLabelClassName}
            placeholder="Enter your password"
            inputClassName={authInputClassName}
            toggleButtonClassName={authPasswordToggleClassName}
          />

          <FormPassword
            control={form.control}
            name="confirmPassword"
            label="Confirm New Password"
            labelClassName={authLabelClassName}
            placeholder="Enter your password"
            inputClassName={authInputClassName}
            toggleButtonClassName={authPasswordToggleClassName}
          />

          <div className="grid grid-cols-2 gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/sign-in")}
              className={authSecondaryButtonClassName}
            >
              Cancel
            </Button>

            <Button className={authButtonClassName} type="submit">
              <span>Save Password</span>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </FieldGroup>
      </ReuseableForm>
    </AuthLayout>
  );
};

export default UpdatePassword;
