import { ReactNode } from "react";
import { Control, FieldPath, FieldValues } from "react-hook-form";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { cn } from "@/lib/utils";

interface PillOption {
  value: string;
  label: string;
}

interface PillRadioFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
  options: PillOption[];
  label?: ReactNode;
  labelClassName?: string;
  className?: string;
  activeClassName?: string;
}

const PillRadioField = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
>({
  control,
  name,
  options,
  label,
  labelClassName,
  className,
  activeClassName = "border-[#155dfc] bg-[#155dfc] text-white",
}: PillRadioFieldProps<TFieldValues, TName>) => {
  return (
    <FormBase
      control={control}
      name={name}
      label={label}
      labelClassName={labelClassName}
    >
      {({ value, onChange }) => (
        <div
          role="radiogroup"
          className={cn(
            "grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-4",
            className
          )}
        >
          {options.map((option) => {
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
                    ? activeClassName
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

export default PillRadioField;
