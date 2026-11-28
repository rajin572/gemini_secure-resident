import { Control } from "react-hook-form";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { cn } from "@/lib/utils";
import { AddVisitorFormValues } from "@/schemas/addVisitor";
import { lightLabelClass } from "@/Components/Dashboard/shared/formStyles";
import { VISITOR_CATEGORY_OPTIONS } from "./visitorConstants";

interface VisitorCategoryFieldProps {
  control: Control<AddVisitorFormValues>;
}

const VisitorCategoryField = ({ control }: VisitorCategoryFieldProps) => {
  return (
    <FormBase
      control={control}
      name="category"
      label="Visitor Category"
      labelClassName={lightLabelClass}
    >
      {({ value, onChange }) => (
        <div
          role="radiogroup"
          aria-label="Visitor category"
          className="grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-3 md:grid-cols-6"
        >
          {VISITOR_CATEGORY_OPTIONS.map((option) => {
            const isActive = value === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => onChange(option.value)}
                className={cn(
                  "h-9 cursor-pointer rounded-md border px-2 text-xs font-medium transition-colors",
                  isActive
                    ? "border-[#155dfc] bg-[#155dfc] text-white"
                    : "border-slate-200 bg-white text-black hover:bg-slate-50"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </FormBase>
  );
};

export default VisitorCategoryField;
