import { Control, FieldPath, FieldValues } from "react-hook-form";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { cn } from "@/lib/utils";

interface ChoiceOption {
  value: string | number;
  label: string;
}

interface SettingsChoiceFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
  options: ChoiceOption[];
}

const SettingsChoiceField = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
>({
  control,
  name,
  options,
}: SettingsChoiceFieldProps<TFieldValues, TName>) => {
  return (
    <FormBase control={control} name={name}>
      {({ value, onChange }) => (
        <div
          role="radiogroup"
          className="flex items-center gap-2"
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
                  "h-8 cursor-pointer rounded-md px-3 font-mono text-xs font-semibold transition-colors",
                  isActive
                    ? "bg-[#0f172b] text-white"
                    : "bg-slate-100 text-black hover:bg-slate-200"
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

export default SettingsChoiceField;
