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
import VisitorCategoryField from "./VisitorCategoryField";
import VisitorScheduleFields from "./VisitorScheduleFields";
import { DUMMY_VISITORS } from "./visitorDummyData";
import { getDefaultVisitWindow } from "./visitorUtils";
// import { useCreateVisitorMutation } from "@/redux/features/visitor/visitorApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
// import { combineDateAndTime } from "./visitorUtils";

const AddVisitorForm = () => {
  const navigate = useNavigate();
  const form = useForm<AddVisitorFormValues>({
    resolver: zodResolver(addVisitorSchema),
    defaultValues: {
      category: "GUEST",
      fullName: "",
      mobile: "",
      ...getDefaultVisitWindow(),
      licensePlate: "",
      notes: "",
    },
  });

  // TODO: wire to useCreateVisitorMutation once the endpoint exists.
  // const [createVisitor] = useCreateVisitorMutation();

  const handleSubmit = async (_values: AddVisitorFormValues) => {
    // const res = await tryCatchWrapper(
    //   createVisitor,
    //   {
    //     body: {
    //       category: _values.category,
    //       fullName: _values.fullName,
    //       mobile: _values.mobile || undefined,
    //       startAt: combineDateAndTime(_values.visitDate, _values.visitTime),
    //       endAt: combineDateAndTime(_values.endDate, _values.endTime),
    //       licensePlate: _values.licensePlate || undefined,
    //       notes: _values.notes || undefined,
    //     },
    //   },
    //   { toastLoadingMessage: "Generating gate pass..." }
    // );
    // if (res?.success) {
    //   navigate(`/admin/visitors/${res.data._id}/pass`);
    // }
    navigate(`/admin/visitors/${DUMMY_VISITORS[0]._id}/pass`);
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

          <Button type="submit" className={primaryButtonClass}>
            Generate Encrypted QR Gate Pass
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default AddVisitorForm;
