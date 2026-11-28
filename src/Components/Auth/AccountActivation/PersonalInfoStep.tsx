import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FieldGroup } from "@/Components/ui/field";
import {
  authButtonClassName,
  authInputClassName,
  authLabelClassName,
} from "@/Components/Shared/AuthLayout";
import { cn } from "@/lib/utils";
import {
  activationPersonalSchema,
  ActivationPersonalFormValues,
} from "@/schemas/accountActivation";
import { TResidentRole } from "@/types";

interface PersonalInfoStepProps {
  defaultValues: ActivationPersonalFormValues;
  onNext: (values: ActivationPersonalFormValues) => void;
}

const ROLE_OPTIONS: Array<{
  value: TResidentRole;
  title: string;
  subtitle: string;
}> = [
  {
    value: "HOMEOWNER",
    title: "Homeowner",
    subtitle: "Registered Title",
  },
  {
    value: "TENANT",
    title: "Tenant / Lessee",
    subtitle: "Valid Lease",
  },
];

const PersonalInfoStep = ({ defaultValues, onNext }: PersonalInfoStepProps) => {
  const form = useForm<ActivationPersonalFormValues>({
    resolver: zodResolver(activationPersonalSchema),
    defaultValues,
  });

  const selectedRole = form.watch("role");

  return (
    <ReuseableForm form={form} onSubmit={onNext}>
      <FieldGroup className="gap-3.5">
        <FormInput
          control={form.control}
          name="communityName"
          label="Community Name"
          labelClassName={authLabelClassName}
          placeholder="Phoenix Park Village 1"
          inputClassName={authInputClassName}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormInput
            control={form.control}
            name="firstName"
            label="First Name"
            labelClassName={authLabelClassName}
            placeholder="e.g. Jhon"
            inputClassName={authInputClassName}
          />

          <FormInput
            control={form.control}
            name="lastName"
            label="Last Name"
            labelClassName={authLabelClassName}
            placeholder="e.g. Doe"
            inputClassName={authInputClassName}
          />
        </div>

        <FormInput
          control={form.control}
          name="email"
          label="Email Address"
          labelClassName={authLabelClassName}
          placeholder="Enter your email address"
          inputClassName={authInputClassName}
        />

        <FormInput
          control={form.control}
          name="phone"
          label="Jamaican Phone (+1 876)"
          labelClassName={authLabelClassName}
          placeholder="Enter your phone number"
          inputClassName={authInputClassName}
        />

        <div className="grid grid-cols-2 gap-3 pt-1">
          {ROLE_OPTIONS.map((option) => {
            const isSelected = selectedRole === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  form.setValue("role", option.value, { shouldValidate: true })
                }
                className={cn(
                  "rounded-xl border px-3.5 py-3 text-left transition-colors cursor-pointer",
                  isSelected
                    ? "border-[#0d5ef4] bg-[#0d5ef4]/15"
                    : "border-[#1f3154] bg-[#0e1b33]/70 hover:border-[#2c4470]"
                )}
              >
                <p className="text-xs sm:text-[13px] font-semibold text-white">
                  {option.title}
                </p>
                <p className="mt-0.5 text-[11px] text-[#8ea1be]">
                  {option.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <Button className={`${authButtonClassName} mt-1`} type="submit">
          <span>Continue</span>
          <ChevronRight className="size-4" />
        </Button>
      </FieldGroup>
    </ReuseableForm>
  );
};

export default PersonalInfoStep;
