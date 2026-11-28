import { Clock } from "lucide-react";
import { Control } from "react-hook-form";
import {
  FormDatePicker,
  FormTimePicker,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import {
  lightLabelClass,
  lightPickerClass,
} from "@/Components/Dashboard/shared/formStyles";
import { cn } from "@/lib/utils";
import { AddVisitorFormValues } from "@/schemas/addVisitor";

interface VisitorScheduleFieldsProps {
  control: Control<AddVisitorFormValues>;
}

const timeIcon = <Clock className="ml-auto size-4 text-black" />;

const VisitorScheduleFields = ({ control }: VisitorScheduleFieldsProps) => {
  return (
    <div className="grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2 md:grid-cols-4">
      <FormDatePicker
        control={control}
        name="visitDate"
        label="Visit Date"
        labelClassName={lightLabelClass}
        formatString="MM/dd/yyyy"
        iconPosition="right"
        triggerClassName={lightPickerClass}
      />
      <FormTimePicker
        control={control}
        name="visitTime"
        label="Visit Time"
        labelClassName={lightLabelClass}
        icon={timeIcon}
        triggerClassName={cn(lightPickerClass, "w-full justify-between")}
      />
      <FormDatePicker
        control={control}
        name="endDate"
        label="End Date"
        labelClassName={lightLabelClass}
        formatString="MM/dd/yyyy"
        iconPosition="right"
        triggerClassName={lightPickerClass}
      />
      <FormTimePicker
        control={control}
        name="endTime"
        label="End Time"
        labelClassName={lightLabelClass}
        icon={timeIcon}
        triggerClassName={cn(lightPickerClass, "w-full justify-between")}
      />
    </div>
  );
};

export default VisitorScheduleFields;
