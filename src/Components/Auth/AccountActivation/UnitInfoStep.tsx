import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, ChevronRight } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FieldGroup } from "@/Components/ui/field";
import {
  authButtonClassName,
  authInputClassName,
  authLabelClassName,
  authSecondaryButtonClassName,
} from "@/Components/Shared/AuthLayout";
import { cn } from "@/lib/utils";
import {
  activationUnitSchema,
  ActivationUnitFormValues,
} from "@/schemas/accountActivation";
// import { useUpdateActivationUnitMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface UnitInfoStepProps {
  communityName: string;
  defaultValues: ActivationUnitFormValues;
  onBack: () => void;
  onChangeCommunity: () => void;
  onNext: (values: ActivationUnitFormValues) => void;
}

const UnitInfoStep = ({
  communityName,
  defaultValues,
  onBack,
  onChangeCommunity,
  onNext,
}: UnitInfoStepProps) => {
  const form = useForm<ActivationUnitFormValues>({
    resolver: zodResolver(activationUnitSchema),
    defaultValues,
  });

  // TODO: wire to useUpdateActivationUnitMutation when editing an existing draft.
  // const [updateActivationUnit] = useUpdateActivationUnitMutation();

  const handleSubmit = async (values: ActivationUnitFormValues) => {
    // const res = await tryCatchWrapper(
    //   updateActivationUnit,
    //   { params: { id: "draft-id" }, body: values },
    //   { toastLoadingMessage: "Updating unit information..." }
    // );
    // if (res?.success) {
    //   onNext(values);
    // }
    onNext(values);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#1d345c] bg-[#0f1f3d]/75 px-4 py-3">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6f86aa]">
            Estate Assignment
          </p>
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
            <Building2 className="size-4 text-[#7ca0d0]" />
            <span>{communityName || "Phoenix Park Village 1"}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onChangeCommunity}
          className="text-xs font-medium text-[#2563eb] hover:text-[#60a5fa] transition-colors cursor-pointer shrink-0"
        >
          Change
        </button>
      </div>

      <ReuseableForm form={form} onSubmit={handleSubmit}>
        <FieldGroup className="gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormInput
              control={form.control}
              name="phase"
              label="Phase"
              labelClassName={authLabelClassName}
              placeholder="Phase 1"
              inputClassName={authInputClassName}
            />

            <FormInput
              control={form.control}
              name="lotNumber"
              label="Lot Number"
              labelClassName={authLabelClassName}
              placeholder="Lot 125"
              inputClassName={authInputClassName}
            />
          </div>

          <FormInput
            control={form.control}
            name="streetName"
            label="Street Name / Avenue"
            labelClassName={authLabelClassName}
            placeholder="Orchid Way"
            inputClassName={authInputClassName}
          />

          <div className="flex items-center gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className={cn(authSecondaryButtonClassName, "px-5 shrink-0")}
            >
              Back
            </Button>

            <Button className={authButtonClassName} type="submit">
              <span>Continue</span>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </FieldGroup>
      </ReuseableForm>
    </div>
  );
};

export default UnitInfoStep;
