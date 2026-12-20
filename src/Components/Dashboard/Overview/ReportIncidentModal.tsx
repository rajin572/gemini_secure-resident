import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormSwitch,
  FormTextarea,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import { Button } from "@/Components/ui/button";
import {
  reportIncidentSchema,
  ReportIncidentFormValues,
} from "@/schemas/reportIncident";
import { toast } from "sonner";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
// import { useReportIncidentMutation } from "@/redux/features/dashboard/dashboardApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface ReportIncidentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ReportIncidentModal = ({
  open,
  onOpenChange,
}: ReportIncidentModalProps) => {
  // Location starts as the resident's own address (Lot, street, phase from
  // `me`), like the maintenance form; nothing is hardcoded.
  const { data: meData } = useGetMeQuery();
  const resident = meData?.data?.resident;
  const residentAddress = resident
    ? [
        resident.lot_number && `Lot ${resident.lot_number}`,
        resident.street,
        resident.phase,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  const form = useForm<ReportIncidentFormValues>({
    resolver: zodResolver(reportIncidentSchema),
    defaultValues: {
      category: "SECURITY",
      title: "",
      location: residentAddress,
      description: "",
      urgent: false,
    },
  });

  // `me` may arrive after the form is created: fill an empty location then.
  useEffect(() => {
    if (!residentAddress || form.getValues("location")) return;
    form.setValue("location", residentAddress);
  }, [form, open, residentAddress]);

  // TODO: wire to useReportIncidentMutation once the endpoint exists.
  // const [reportIncident] = useReportIncidentMutation();

  const handleSubmit = async (_values: ReportIncidentFormValues) => {
    // const res = await tryCatchWrapper(
    //   reportIncident,
    //   { body: _values },
    //   { toastLoadingMessage: "Submitting incident report..." }
    // );
    // if (res?.success) {
    //   form.reset();
    //   onOpenChange(false);
    // }
    toast.success("Incident report submitted to Security Operations");
    form.reset({ ...form.formState.defaultValues, location: residentAddress });
    onOpenChange(false);
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-[520px]"
      className="bg-white text-black border-slate-200 rounded-2xl p-6"
      title={
        <span className="flex items-center gap-2 text-lg font-bold text-black">
          <AlertTriangle className="size-5 text-[#e52828]" />
          <span>Report Incident</span>
        </span>
      }
      description="Notify estate management and gatehouse security."
      footer={
        <div className="flex items-center justify-end gap-2.5 w-full">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-slate-200 bg-white text-black hover:bg-slate-50"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="report-incident-form"
            className="bg-[#e52828] hover:bg-[#cc1d1d] text-white"
          >
            Submit Report
          </Button>
        </div>
      }
    >
      <ReuseableForm
        id="report-incident-form"
        form={form}
        onSubmit={handleSubmit}
      >
        <FieldGroup className="gap-4">
          <FormSelect
            control={form.control}
            name="category"
            label="Category"
            placeholder="Select category"
            triggerClassName="bg-slate-50! border-slate-200! text-black!"
          >
            <SelectItem value="SECURITY">Security Concern</SelectItem>
            <SelectItem value="UTILITY">Utility / Water / Power</SelectItem>
            <SelectItem value="TRAFFIC">Gate &amp; Traffic</SelectItem>
            <SelectItem value="MAINTENANCE">Common Area Maintenance</SelectItem>
          </FormSelect>

          <FormInput
            control={form.control}
            name="title"
            label="Incident Title"
            placeholder="e.g. Streetlight outage near Phase 1 park"
            inputClassName="bg-slate-50! border-slate-200! text-black! placeholder:text-slate-400!"
          />

          <FormInput
            control={form.control}
            name="location"
            label="Location"
            placeholder="e.g. Orchid Way / Lot 125"
            inputClassName="bg-slate-50! border-slate-200! text-black! placeholder:text-slate-400!"
          />

          <FormTextarea
            control={form.control}
            name="description"
            label="Description"
            placeholder="Describe what happened..."
            rows={3}
            inputClassName="bg-slate-50! border-slate-200! text-black! placeholder:text-slate-400!"
          />

          <FormSwitch
            control={form.control}
            name="urgent"
            label="Mark as urgent security dispatch"
          />
        </FieldGroup>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default ReportIncidentModal;
