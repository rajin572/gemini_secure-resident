import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight, Lock, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout, {
  authButtonClassName,
  authInputClassName,
  authLabelClassName,
  authPasswordToggleClassName,
} from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import {
  FormCheckbox,
  FormInput,
  FormPassword,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FieldGroup } from "@/Components/ui/field";
import useUserData from "@/hooks/useUserData";
import { signInSchema, SignInFormValues } from "@/schemas/signIn";
// import { useLoginMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";
// import Cookies from "js-cookie";
// import { toast } from "sonner";

const SignIn = () => {
  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
  });

  const navigate = useNavigate();
  const userExist = useUserData();

  // TODO: wire to useLoginMutation once the endpoint is connected.
  // const [login] = useLoginMutation();

  useEffect(() => {
    if (userExist?.role === "admin") {
      navigate("/", { replace: true });
    }
  }, [navigate, userExist]);

  const onFinish = async (_data: SignInFormValues) => {
    // const res = await tryCatchWrapper(
    //   login,
    //   { body: _data },
    //   { toastLoadingMessage: "Signing in..." }
    // );
    // if (res?.statusCode === 200 && res?.data?.user?.role === "admin") {
    //   Cookies.remove("gemini_secure_community_forgetToken");
    //   Cookies.remove("gemini_secure_community_forgetEmail");
    //   Cookies.remove("gemini_secure_community_forgetOtpMatchToken");
    //   Cookies.set("gemini_secure_community_accessToken", res?.data?.accessToken, {
    //     path: "/",
    //     expires: _data.rememberMe ? 365 : 1,
    //     secure: false,
    //   });
    //   form.reset();
    //   navigate("/", { replace: true });
    // } else if (res?.statusCode === 200 && res?.data?.user?.role !== "admin") {
    //   form.reset();
    //   toast.error("Access Denied", { duration: 2000 });
    // }
    form.reset();
    navigate("/", { replace: true });
  };

  return (
    <AuthLayout
      cardTitle="Welcome Back"
      cardDescription="Sign in to your GeminiSecure Resident account."
      footerSlot={
        <p className="text-xs sm:text-[13px] text-[#8ea1be]">
          New resident?{" "}
          <Link
            to="/account-activation"
            className="font-medium text-[#2563eb] hover:text-[#60a5fa] transition-colors"
          >
            Account Activation
          </Link>
        </p>
      }
    >
      <ReuseableForm form={form} onSubmit={onFinish}>
        <FieldGroup className="gap-4">
          <FormInput
            prefix={<Mail className="size-4 text-[#6e82a3]" />}
            control={form.control}
            name="email"
            label="Email Address"
            labelClassName={authLabelClassName}
            placeholder="example@gmail.com"
            inputClassName={authInputClassName}
          />

          <FormPassword
            prefix={<Lock className="size-4 text-[#6e82a3]" />}
            control={form.control}
            name="password"
            label="Password"
            labelClassName={authLabelClassName}
            placeholder="••••••••••"
            inputClassName={authInputClassName}
            toggleButtonClassName={authPasswordToggleClassName}
          />

          <div className="flex items-center justify-between gap-3 pt-0.5">
            <FormCheckbox
              control={form.control}
              name="rememberMe"
              label="Remember me"
              className="w-auto gap-2"
              labelClassName="text-xs! font-normal! text-[#cbd5e1]! cursor-pointer"
              checkboxClassName="border-[#2a3f66] bg-[#13213c] data-[state=checked]:bg-secondary-color data-[state=checked]:border-secondary-color data-[state=checked]:text-white"
            />

            <Link
              to="/forgot-password"
              className="text-xs font-medium text-[#2563eb] hover:text-[#60a5fa] transition-colors shrink-0"
            >
              Forgot password?
            </Link>
          </div>

          <Button className={`${authButtonClassName} mt-1`} type="submit">
            <span>Sign In</span>
            <ChevronRight className="size-4" />
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </AuthLayout>
  );
};

export default SignIn;
