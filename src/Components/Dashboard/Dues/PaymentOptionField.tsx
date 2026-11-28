import { Control } from "react-hook-form";
import { FormBase } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { cn } from "@/lib/utils";
import { PayDuesFormValues } from "@/schemas/payDues";
import { formatCurrency } from "@/utils/formatMoney";
import { INSTALLMENT_OPTIONS } from "./duesConstants";
import { getInstallmentAmount } from "./duesUtils";

interface PaymentOptionFieldProps {
  control: Control<PayDuesFormValues>;
  totalDue: number;
  currency: string;
}

const PaymentOptionField = ({
  control,
  totalDue,
  currency,
}: PaymentOptionFieldProps) => {
  return (
    <FormBase control={control} name="installmentPercent">
      {({ value, onChange }) => (
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-black">
              Payment Option
            </p>
            <p className="text-sm text-black">{value}% Selected</p>
          </div>
          <p className="mt-1 text-sm text-black">
            Calculate payment based on 25%, 50%, 75%, or 100% of total
            assessment
          </p>

          <div
            role="radiogroup"
            aria-label="Payment option"
            className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4"
          >
            {INSTALLMENT_OPTIONS.map((option) => {
              const isActive = value === option.percent;
              return (
                <button
                  key={option.percent}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => onChange(option.percent)}
                  className={cn(
                    "cursor-pointer rounded-lg border px-3 py-3 text-left transition-colors",
                    isActive
                      ? "border-blue-300 bg-blue-50"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  )}
                >
                  <span className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-black">
                      {option.percent}%
                    </span>
                    <span className="text-black">{option.fraction}</span>
                  </span>
                  <span className="mt-2 block font-mono text-sm font-semibold text-black">
                    {formatCurrency(
                      getInstallmentAmount(totalDue, option.percent),
                      currency
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </FormBase>
  );
};

export default PaymentOptionField;
