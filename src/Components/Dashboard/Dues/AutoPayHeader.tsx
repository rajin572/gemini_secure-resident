import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  FormSwitch,
  ReuseableForm,
} from "@/Components/ui/CustomUi/ReuseForm/Form";

interface AutoPayHeaderProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
}

interface AutoPayToggleValues {
  enabled: boolean;
}

const AutoPayHeader = ({ enabled, onToggle }: AutoPayHeaderProps) => {
  const form = useForm<AutoPayToggleValues>({ defaultValues: { enabled } });

  useEffect(() => {
    const subscription = form.watch((values, { name }) => {
      if (name === "enabled") onToggle(Boolean(values.enabled));
    });
    return () => subscription.unsubscribe();
  }, [form, onToggle]);

  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-black">
          AutoPay Settings
        </h2>
        <p className="mt-0.5 text-sm text-black">
          Automatic Monthly Billing &mdash; Your dues will be paid automatically
          on the due date each month.
        </p>
      </div>
      <ReuseableForm form={form} id="autopay-toggle-form">
        <FormSwitch
          control={form.control}
          name="enabled"
          switchClassName="h-7 w-12 data-[state=checked]:bg-emerald-600 data-[state=unchecked]:bg-slate-300 [&_[data-slot=switch-thumb]]:size-6 [&_[data-slot=switch-thumb]]:bg-white"
        />
      </ReuseableForm>
    </div>
  );
};

export default AutoPayHeader;
