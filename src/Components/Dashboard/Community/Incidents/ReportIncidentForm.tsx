import { useEffect } from "react";
import { Camera } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import {
  FormInput,
  FormTextarea,
  FormUpload,
  ReuseableForm,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import DictateButton from "@/Components/Dashboard/Maintenance/DictateButton";
import PillRadioField from "@/Components/Dashboard/shared/PillRadioField";
import {
  lightInputClass,
  lightLabelClass,
  lightTextareaClass,
} from "@/Components/Dashboard/shared/formStyles";
import {
  communityIncidentSchema,
  CommunityIncidentFormValues,
} from "@/schemas/community";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import { useCreateIncidentMutation } from "@/redux/features/incident/incidentApi";
import { toFormData } from "@/utils/authCookies";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import CommunityBackButton from "../shared/CommunityBackButton";
import {
  INCIDENT_CLASSIFICATIONS,
  INCIDENT_PRIORITY_OPTIONS,
} from "./incidentConstants";

interface ReportIncidentFormProps {
  onBack: () => void;
  onSubmitted: (incidentId?: number) => void;
}

const ReportIncidentForm = ({ onBack, onSubmitted }: ReportIncidentFormProps) => {
  const { data: meData } = useGetMeQuery();
  const [createIncident, { isLoading }] = useCreateIncidentMutation();
  const form = useForm<CommunityIncidentFormValues>({
    resolver: zodResolver(communityIncidentSchema),
    defaultValues: {
      classification: INCIDENT_CLASSIFICATIONS[0].value,
      category: "low",
      details: "",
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

  const handleSubmit = async (values: CommunityIncidentFormValues) => {
    const { attachments, ...data } = values;
    const formData = toFormData(data);
    attachments.forEach((item) => formData.append("attachments[]", item.file));

    const res = await tryCatchWrapper(
      createIncident,
      { body: formData },
      { toastLoadingMessage: "Submitting incident report..." }
    );
    if (res?.success) onSubmitted(res.data?.id);
  };

  return (
    <div className="space-y-4">
      <CommunityBackButton label="Back to Incident Reports" onClick={onBack} />

      <ReuseCard className="max-w-4xl p-5 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-black">
          Report Incident
        </h2>

        <ReuseableForm
          id="report-incident-form"
          form={form}
          onSubmit={handleSubmit}
          className="mt-5"
        >
          <FieldGroup className="gap-5">
            <PillRadioField
              control={form.control}
              name="classification"
              label="Incident Classification"
              labelClassName={lightLabelClass}
              options={INCIDENT_CLASSIFICATIONS}
            />

            <PillRadioField
              control={form.control}
              name="category"
              label="Request Priority"
              labelClassName={lightLabelClass}
              options={INCIDENT_PRIORITY_OPTIONS}
              activeClassName="border-[#e7000b] bg-[#e7000b] text-white"
            />

            <DictateButton
              control={form.control}
              name="details"
              label="Dictate Incident Details (Jamaican Speech-to-Text)"
            />

            <FormTextarea
              control={form.control}
              name="details"
              label="Incident Details"
              labelClassName={lightLabelClass}
              placeholder="Describe the incident or safety concern..."
              rows={4}
              inputClassName={lightTextareaClass}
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
              title="Attach Photo of Defect / Incident"
              icon={<Camera className="size-4 text-[#155dfc]" />}
              dropzoneClassName="h-[52px] flex-row gap-2 rounded-lg p-0 [&_p]:text-xs"
            />

            <Button
              type="submit"
              disabled={isLoading}
              className="h-11 w-full rounded-md bg-[#e7000b] text-sm font-semibold text-white hover:bg-[#c10007]"
            >
              Submit Official Incident Report
            </Button>
          </FieldGroup>
        </ReuseableForm>
      </ReuseCard>
    </div>
  );
};

export default ReportIncidentForm;
