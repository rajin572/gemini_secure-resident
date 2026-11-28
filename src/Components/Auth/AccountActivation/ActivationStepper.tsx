import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type ActivationWizardStep = 1 | 2 | 3 | 4;

interface ActivationStepperProps {
  currentStep: ActivationWizardStep;
  onStepClick?: (step: ActivationWizardStep) => void;
}

const ACTIVATION_STEPS: Array<{ step: ActivationWizardStep; label: string }> = [
  { step: 1, label: "Personal Information" },
  { step: 2, label: "Unit Information" },
  { step: 3, label: "Identity Verification" },
  { step: 4, label: "Information Confirmation" },
];

const ActivationStepper = ({
  currentStep,
  onStepClick,
}: ActivationStepperProps) => {
  return (
    <div className="grid grid-cols-4 gap-2">
      {ACTIVATION_STEPS.map(({ step, label }) => {
        const isCompleted = step < currentStep;
        const isActive = step === currentStep;
        const canClick = Boolean(onStepClick && step <= currentStep);

        return (
          <button
            key={step}
            type="button"
            disabled={!canClick}
            onClick={() => canClick && onStepClick?.(step)}
            className={cn(
              "flex flex-col items-center gap-2 text-center focus:outline-none",
              canClick ? "cursor-pointer" : "cursor-default"
            )}
          >
            <span
              className={cn(
                "flex size-7 items-center justify-center rounded-full text-xs font-bold transition-colors",
                isCompleted && "bg-[#00c875] text-white",
                isActive && "bg-[#0d5ef4] text-white shadow-sm shadow-[#0d5ef4]/40",
                !isCompleted && !isActive && "bg-[#1e2d48] text-[#7c90b0]"
              )}
            >
              {isCompleted ? (
                <Check className="size-3.5 stroke-[2.75]" />
              ) : (
                step
              )}
            </span>

            <span
              className={cn(
                "text-[10px] leading-tight transition-colors",
                isActive && "font-semibold text-white",
                isCompleted && "font-medium text-[#8ea1be]",
                !isCompleted && !isActive && "font-normal text-[#627594]"
              )}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ActivationStepper;
