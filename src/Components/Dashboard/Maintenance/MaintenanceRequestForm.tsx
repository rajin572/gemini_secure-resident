import { useEffect } from "react";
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
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import { useCreateMaintenanceRequestMutation } from "@/redux/features/maintenance/maintenanceApi";
import { toFormData } from "@/utils/authCookies";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import DictateButton from "./DictateButton";
import {
  MAINTENANCE_CATEGORIES,
  MAINTENANCE_PRIORITY_OPTIONS,
} from "./maintenanceConstants";

const MaintenanceRequestForm = () => {
  const navigate = useNavigate();
  const { data: meData } = useGetMeQuery();
  const [createRequest, { isLoading }] = useCreateMaintenanceRequestMutation();

  const form = useForm<MaintenanceRequestFormValues>({
    resolver: zodResolver(maintenanceRequestSchema),
    defaultValues: {
      category: MAINTENANCE_CATEGORIES[0],
      issue_title: "",
      description: "",
      priority: "low",
      location_details: "",
      attachments: [],
    },
  });

  const resident = meData?.data?.resident;
  useEffect(() => {
    if (!resident || form.getValues("location_details")) return;
    const address = [
      resident.lot_number && `Lot ${resident.lot_number}`,
      resident.street,
      resident.phase,
    ]
      .filter(Boolean)
      .join(", ");
    form.setValue("location_details", address);
  }, [resident, form]);

  const handleSubmit = async (values: MaintenanceRequestFormValues) => {
    const { attachments, ...data } = values;
    const formData = toFormData(data);
    attachments.forEach((item) => formData.append("attachments[]", item.file));

    const res = await tryCatchWrapper(
      createRequest,
      { body: formData },
      { toastLoadingMessage: "Submitting ticket..." }
    );
    if (res?.success) {
      navigate(res.data?.id ? `/admin/maintenance/${res.data.id}` : "/admin/maintenance");
    }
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
            name="issue_title"
            label="Issue Summary"
            labelClassName={lightLabelClass}
            placeholder="e.g., Streetlight pole #14 bulb not turning on"
            inputClassName={lightInputClass}
          />

          <DictateButton control={form.control} name="description" />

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
            name="location_details"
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

          <Button type="submit" disabled={isLoading} className={primaryButtonClass}>
            Submit Ticket to Estate Office
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default MaintenanceRequestForm;
