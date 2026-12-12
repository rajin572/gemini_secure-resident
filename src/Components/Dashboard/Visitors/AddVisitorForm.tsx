import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import {
  FormInput,
  FormTextarea,
  ReuseableForm,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import {
  lightInputClass,
  lightLabelClass,
  lightTextareaClass,
  primaryButtonClass,
} from "@/Components/Dashboard/shared/formStyles";
import { addVisitorSchema, AddVisitorFormValues } from "@/schemas/addVisitor";
import dayjs from "dayjs";
import { useCreateVisitorMutation } from "@/redux/features/visitor/visitorApi";
import { toFormData } from "@/utils/authCookies";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import VisitorCategoryField from "./VisitorCategoryField";
import VisitorScheduleFields from "./VisitorScheduleFields";
import { getDefaultVisitWindow } from "./visitorUtils";

const AddVisitorForm = () => {
  const navigate = useNavigate();
  const form = useForm<AddVisitorFormValues>({
    resolver: zodResolver(addVisitorSchema),
    defaultValues: {
      category: "guest",
      fullName: "",
      mobile: "",
      ...getDefaultVisitWindow(),
      licensePlate: "",
      notes: "",
    },
  });

  const [createVisitor, { isLoading }] = useCreateVisitorMutation();

  const handleSubmit = async (values: AddVisitorFormValues) => {
    const body = toFormData({
      category: values.category,
      full_name: values.fullName,
      visit_date: dayjs(values.visitDate).format("YYYY-MM-DD"),
      visit_time: dayjs(values.visitTime).format("HH:mm"),
      end_date: dayjs(values.endDate).format("YYYY-MM-DD"),
      end_time: dayjs(values.endTime).format("HH:mm"),
      phone: values.mobile || undefined,
      vehicle_license_plate: values.licensePlate || undefined,
      notes_for_guard: values.notes || undefined,
    });

    const res = await tryCatchWrapper(
      createVisitor,
      { body },
      { toastLoadingMessage: "Generating gate pass..." }
    );
    if (res?.success) {
      navigate(
        res.data?.id ? `/admin/visitors/${res.data.id}/pass` : "/admin/visitors"
      );
    }
  };

  return (
    <ReuseCard className="max-w-3xl p-5 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-black">
        Add Visitor
      </h2>
      <p className="mt-1 text-sm text-black">
        Add visitor details to generate an encrypted QR Gate Pass.
      </p>

      <ReuseableForm
        id="add-visitor-form"
        form={form}
        onSubmit={handleSubmit}
        className="mt-6"
      >
        <FieldGroup className="gap-5">
          <VisitorCategoryField control={form.control} />

          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            <FormInput
              control={form.control}
              name="fullName"
              label="Visitor Full Name"
              labelClassName={lightLabelClass}
              placeholder="e.g. Jhon Doe"
              inputClassName={lightInputClass}
            />
            <FormInput
              control={form.control}
              name="mobile"
              label="Visitor Mobile (Optional)"
              labelClassName={lightLabelClass}
              placeholder="e.g. +1 876 565 4865"
              inputClassName={lightInputClass}
            />
          </div>

          <VisitorScheduleFields control={form.control} />

          <FormInput
            control={form.control}
            name="licensePlate"
            label="Vehicle License Plate (Optional)"
            labelClassName={lightLabelClass}
            placeholder="e.g. 2456 GL"
            inputClassName={lightInputClass}
          />

          <FormTextarea
            control={form.control}
            name="notes"
            label="Notes For Guard"
            labelClassName={lightLabelClass}
            placeholder="e.g., Coming for plumbing inspection at backyard."
            rows={3}
            inputClassName={lightTextareaClass}
          />

          <Button type="submit" disabled={isLoading} className={primaryButtonClass}>
            Generate Encrypted QR Gate Pass
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default AddVisitorForm;
