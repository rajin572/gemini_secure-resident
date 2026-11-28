import { CheckCircle2, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { ICommunityIncidentItem } from "@/types";
import CommunityBackButton from "../shared/CommunityBackButton";
import CommunityNavyHeader from "../shared/CommunityNavyHeader";
import CommunitySectionLabel from "../shared/CommunitySectionLabel";
import IncidentStatusTag from "./IncidentStatusTag";
// import { useResolveCommunityIncidentMutation } from "@/redux/features/community/communityApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface IncidentDetailViewProps {
  incident: ICommunityIncidentItem;
  onBack: () => void;
}

const IncidentDetailView = ({ incident, onBack }: IncidentDetailViewProps) => {
  // TODO: wire to useResolveCommunityIncidentMutation once the endpoint exists.
  // const [resolveIncident] = useResolveCommunityIncidentMutation();

  const handleMarkResolved = async () => {
    // const res = await tryCatchWrapper(
    //   resolveIncident,
    //   { params: { incidentId: incident._id } },
    //   { toastLoadingMessage: "Updating incident..." }
    // );
    // if (res?.success) onBack();
    toast.success(`${incident.code} marked as resolved`);
  };

  return (
    <div className="space-y-4">
      <CommunityBackButton label="Back to Incident Reports" onClick={onBack} />

      <ReuseCard className="max-w-4xl overflow-hidden">
        <CommunityNavyHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-xs text-white">
                ID: {incident.code} · Priority: {incident.priority}
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                {incident.title}
              </h2>
              <p className="mt-1 text-sm text-white">
                {incident.location}
              </p>
            </div>
            <IncidentStatusTag
              status={incident.status}
              className={
                incident.status === "Completed"
                  ? "bg-[#05df72] text-black"
                  : "bg-[#fdc700] text-black"
              }
            />
          </div>
        </CommunityNavyHeader>

        <div className="space-y-5 p-5 sm:p-8">
          <p className="text-sm text-black">{incident.description}</p>

          <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">
            <p className="text-sm font-semibold text-[#1c398e]">
              {incident.protocolTitle}
            </p>
            <p className="text-xs text-[#1447e6]">{incident.protocolSummary}</p>
            <p className="mt-2 text-xs font-semibold text-[#1c398e]">
              {incident.assignedUnit}
            </p>
          </div>

          <div>
            <CommunitySectionLabel>Resolution Progress Timeline</CommunitySectionLabel>
            <ol className="mt-4 space-y-4">
              {incident.timeline.map((step, index) => (
                <li key={step._id} className="relative flex gap-3">
                  {index < incident.timeline.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute left-2.5 top-6 h-[calc(100%-4px)] w-px bg-slate-200"
                    />
                  )}
                  <CheckCircle2 className="relative size-5 shrink-0 fill-[#009966] text-white" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-x-3">
                      <p className="text-sm font-semibold text-black">
                        {step.title}
                      </p>
                      <span className="font-mono text-xs text-black">
                        {step.timeLabel}
                      </span>
                    </div>
                    <p className="text-xs text-black">{step.description}</p>
                    <p className="text-xs text-black">{step.byLabel}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                className="h-10 rounded-md bg-[#155dfc] px-4 text-sm font-semibold text-white hover:bg-[#0f4fe0]"
              >
                <Phone className="size-4" />
                Call Management
              </Button>
              {incident.status === "In Progress" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleMarkResolved}
                  className="h-10 rounded-md border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-[#009966] shadow-none hover:bg-emerald-100 hover:text-[#009966]"
                >
                  Mark Resolved
                </Button>
              )}
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="h-10 rounded-md border-slate-200 bg-white px-4 text-sm font-semibold text-black shadow-none hover:bg-slate-50 hover:text-black"
            >
              Close Incident View
            </Button>
          </div>
        </div>
      </ReuseCard>
    </div>
  );
};

export default IncidentDetailView;
