import { Camera } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import {
  FormInput,
  FormSelect,
  FormTextarea,
  FormUpload,
  ReuseableForm,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import PillRadioField from "@/Components/Dashboard/shared/PillRadioField";
import {
  lightInputClass,
  lightLabelClass,
  lightSelectContentClass,
  lightSelectTriggerClass,
  lightTextareaClass,
  primaryButtonClass,
} from "@/Components/Dashboard/shared/formStyles";
import {
  maintenanceRequestSchema,
  MaintenanceRequestFormValues,
} from "@/schemas/maintenanceRequest";
import DictateButton from "./DictateButton";
import {
  MAINTENANCE_CATEGORIES,
  MAINTENANCE_PRIORITY_OPTIONS,
} from "./maintenanceConstants";
import { DUMMY_MAINTENANCE_TICKETS } from "./maintenanceDummyData";
// import { useCreateMaintenanceTicketMutation } from "@/redux/features/maintenance/maintenanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const MaintenanceRequestForm = () => {
  const navigate = useNavigate();
  const form = useForm<MaintenanceRequestFormValues>({
    resolver: zodResolver(maintenanceRequestSchema),
    defaultValues: {
      category: "Street Lighting",
      title: "",
      description: "",
      priority: "LOW",
      location: "Lot 125, Palm Crescent, Phase 2",
      attachments: [],
    },
  });

  // TODO: wire to useCreateMaintenanceTicketMutation once the endpoint exists.
  // const [createTicket] = useCreateMaintenanceTicketMutation();

  const handleSubmit = async (_values: MaintenanceRequestFormValues) => {
    // const { attachments, ...data } = _values;
    // const formData = new FormData();
    // formData.append("data", JSON.stringify(data));
    // attachments.forEach((item) => formData.append("attachments", item.file));
    // const res = await tryCatchWrapper(
    //   createTicket,
    //   { body: formData },
    //   { toastLoadingMessage: "Submitting ticket..." }
    // );
    // if (res?.success) {
    //   navigate(`/admin/maintenance/${res.data.ticketCode}`);
    // }
    navigate(`/admin/maintenance/${DUMMY_MAINTENANCE_TICKETS[0].ticketCode}`);
  };

  return (
    <ReuseCard className="max-w-3xl p-5 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-black">
        Report Maintenance
      </h2>

      <ReuseableForm
        id="maintenance-request-form"
        form={form}
        onSubmit={handleSubmit}
        className="mt-4"
      >
        <FieldGroup className="gap-4">
          <FormSelect
            control={form.control}
            name="category"
            label="Category"
            labelClassName={lightLabelClass}
            placeholder="Select category"
            triggerClassName={lightSelectTriggerClass}
            contentClassName={lightSelectContentClass}
          >
            {MAINTENANCE_CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </FormSelect>

          <FormInput
            control={form.control}
            name="title"
            label="Issue Summary"
            labelClassName={lightLabelClass}
            placeholder="e.g., Streetlight pole #14 bulb not turning on"
            inputClassName={lightInputClass}
          />

          <DictateButton />

          <FormTextarea
            control={form.control}
            name="description"
            label="Detailed Description & Observations"
            labelClassName={lightLabelClass}
            placeholder="Noticed dark streetlight on Palm Crescent near lot 142. Solar battery seems depleted."
            rows={4}
            inputClassName={lightTextareaClass}
          />

          <PillRadioField
            control={form.control}
            name="priority"
            label="Request Priority"
            labelClassName="text-xs font-medium text-black"
            options={MAINTENANCE_PRIORITY_OPTIONS}
          />

          <FormInput
            control={form.control}
            name="location"
            label="Exact Location"
            labelClassName={lightLabelClass}
            placeholder="e.g., Lot 125, Palm Crescent, Phase 2"
            inputClassName={lightInputClass}
          />

          <FormUpload
            control={form.control}
            name="attachments"
            label="Photo / Video Evidence"
            labelClassName={lightLabelClass}
            tone="light"
            accept="image/*,video/*"
            maxFiles={5}
            showCount={false}
            title="Attach Photo of Defect"
            icon={<Camera className="size-4 text-[#155dfc]" />}
            dropzoneClassName="h-[52px] flex-row gap-2 rounded-lg p-0 [&_p]:text-xs"
          />

          <Button type="submit" className={primaryButtonClass}>
            Submit Ticket to Estate Office
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default MaintenanceRequestForm;
