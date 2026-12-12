import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { FormCheckbox } from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FieldGroup } from "@/Components/ui/field";
import {
  authButtonClassName,
  authSecondaryButtonClassName,
} from "@/Components/Shared/AuthLayout";
import { cn } from "@/lib/utils";
import {
  activationConfirmationSchema,
  ActivationConfirmationFormValues,
} from "@/schemas/accountActivation";
import { TResidentRole } from "@/types";

interface ConfirmationStepProps {
  summary: {
    fullName: string;
    role: TResidentRole;
    communityName: string;
    phase: string;
    lotNumber: string;
  };
  defaultValues: ActivationConfirmationFormValues;
  onBack: () => void;
  onSubmit: (values: ActivationConfirmationFormValues) => void;
  isSubmitting?: boolean;
}

const ConfirmationStep = ({
  summary,
  defaultValues,
  onBack,
  onSubmit,
  isSubmitting,
}: ConfirmationStepProps) => {
  const form = useForm<ActivationConfirmationFormValues>({
    resolver: zodResolver(activationConfirmationSchema),
    defaultValues,
  });

  const summaryItems = [
    { label: "Name", value: summary.fullName || "Jhon Doe" },
    {
      label: "Role",
      value: summary.role === "Tenant" ? "Tenant / Lessee" : "Homeowner",
    },
    {
      label: "Community",
      value: summary.communityName || "Phoenix Park Village 1",
    },
    {
      label: "Phase & Lot",
      value: `${summary.phase}, ${summary.lotNumber}`,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#1d2e4e] bg-[#0e1b33]/75 p-4 space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7f92b0]">
          Summary
        </p>

        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
          {summaryItems.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <p className="text-[11px] text-[#7f92b0]">{item.label}</p>
              <p className="text-xs sm:text-[13px] font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <ReuseableForm form={form} onSubmit={onSubmit}>
        <FieldGroup className="gap-3">
          <FormCheckbox
            control={form.control}
            name="agreeCovenants"
            label="I agree to the Phoenix Park Community Covenants, gate RFID policies, and dues schedule."
            className="items-start gap-2.5"
            labelClassName="text-xs! font-normal! leading-relaxed! text-[#cbd5e1]! cursor-pointer"
            checkboxClassName="mt-0.5 border-[#2a3f66] bg-[#13213c] data-[state=checked]:bg-secondary-color data-[state=checked]:border-secondary-color data-[state=checked]:text-white"
          />

          <FormCheckbox
            control={form.control}
            name="enableGpsTelemetry"
            label="Enable encrypted 24/7 Gate Patrol GPS telemetry during Emergency Panic triggers."
            className="items-start gap-2.5"
            labelClassName="text-xs! font-normal! leading-relaxed! text-[#cbd5e1]! cursor-pointer"
            checkboxClassName="mt-0.5 border-[#2a3f66] bg-[#13213c] data-[state=checked]:bg-secondary-color data-[state=checked]:border-secondary-color data-[state=checked]:text-white"
          />

          <div className="flex items-center gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className={cn(authSecondaryButtonClassName, "px-5 shrink-0")}
            >
              Back
            </Button>

            <Button
              className={cn(authButtonClassName, "flex-1 min-w-0")}
              type="submit"
              disabled={isSubmitting}
            >
              <span>Continue</span>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </FieldGroup>
      </ReuseableForm>
    </div>
  );
};

export default ConfirmationStep;
