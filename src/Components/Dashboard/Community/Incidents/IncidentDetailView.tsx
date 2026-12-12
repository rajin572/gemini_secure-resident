import { useState } from "react";
import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import AttachmentThumbnails from "@/Components/ui/CustomUi/AttachmentViewer/AttachmentThumbnails";
import { HELP_CONTACTS } from "@/Components/Dashboard/Profile/profileConstants";
import {
  useGetIncidentDetailsQuery,
  useResolveIncidentMutation,
} from "@/redux/features/incident/incidentApi";
import { formatReceiptDateTime } from "@/utils/dateFormet";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import CommunityBackButton from "../shared/CommunityBackButton";
import CommunityNavyHeader from "../shared/CommunityNavyHeader";
import CommunitySectionLabel from "../shared/CommunitySectionLabel";
import IncidentStatusTag from "./IncidentStatusTag";
import {
  formatIncidentCode,
  getIncidentPriorityLabel,
  getIncidentStatus,
} from "./incidentConstants";

interface IncidentDetailViewProps {
  incidentId: number;
  onBack: () => void;
}

const securityDesk = HELP_CONTACTS[0];

const IncidentDetailView = ({ incidentId, onBack }: IncidentDetailViewProps) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { data, isFetching } = useGetIncidentDetailsQuery(incidentId, {
    refetchOnMountOrArgChange: true,
  });
  const [resolveIncident, { isLoading: isResolving }] = useResolveIncidentMutation();
  const incident = data?.data;

  const backButton = (
    <CommunityBackButton label="Back to Incident Reports" onClick={onBack} />
  );

  if (!incident) {
    return (
      <div className="space-y-4">
        {backButton}
        {isFetching ? (
          <div className="flex justify-center py-20">
            <SpinLoader />
          </div>
        ) : (
          <div className="py-10 text-center text-sm text-secondbase-color">
            Incident report not found.
          </div>
        )}
      </div>
    );
  }

  const isOpen = getIncidentStatus(incident.status) !== "completed";
  const logs = incident.logs ?? [];
  const attachments = incident.attachments ?? [];

  const handleResolve = async () => {
    const res = await tryCatchWrapper(
      resolveIncident,
      { params: { id: incident.id } },
      { toastLoadingMessage: "Updating incident..." }
    );
    if (res?.success) setConfirmOpen(false);
  };

  return (
    <div className="space-y-4">
      {backButton}

      <ReuseCard className="max-w-4xl overflow-hidden">
        <CommunityNavyHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-xs text-white">
                ID: {formatIncidentCode(incident.id)} · Priority:{" "}
                {getIncidentPriorityLabel(incident.category)}
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                {incident.classification}
              </h2>
              <p className="mt-1 text-sm text-white">
                {incident.location_details} ·{" "}
                {formatReceiptDateTime(incident.created_at)}
              </p>
            </div>
            <IncidentStatusTag status={incident.status} onDark />
          </div>
        </CommunityNavyHeader>

        <div className="space-y-5 p-5 sm:p-8">
          <p className="whitespace-pre-line text-sm text-black">{incident.details}</p>

          {attachments.length > 0 && (
            <div className="space-y-3">
              <CommunitySectionLabel>Photo / Video Evidence</CommunitySectionLabel>
              <AttachmentThumbnails files={attachments} />
            </div>
          )}

          {logs.length > 0 && (
            <div>
              <CommunitySectionLabel>Resolution Progress Timeline</CommunitySectionLabel>
              <ol className="mt-4 space-y-4">
                {logs.map((step, index) => (
                  <li key={step.id} className="relative flex gap-3">
                    {index < logs.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute left-2.5 top-6 h-[calc(100%-4px)] w-px bg-slate-200"
                      />
                    )}
                    <CheckCircle2 className="relative size-5 shrink-0 fill-[#009966] text-white" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-x-3">
                        <p className="text-sm font-semibold text-black">{step.title}</p>
                        <span className="font-mono text-xs text-black">
                          {formatReceiptDateTime(step.occurred_at)}
                        </span>
                      </div>
                      {step.subtitle && (
                        <p className="text-xs text-black">{step.subtitle}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="h-10 rounded-md bg-[#155dfc] px-4 text-sm font-semibold text-white hover:bg-[#0f4fe0]"
              >
                <a href={`tel:${securityDesk.phone}`}>
                  <Phone className="size-4" />
                  Call Security Desk
                </a>
              </Button>
              {isOpen && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConfirmOpen(true)}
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

      <ConfirmModal<null>
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        currentRecord={null}
        onConfirm={handleResolve}
        loading={isResolving}
        title="Mark Incident Resolved"
        description={`Mark incident ${formatIncidentCode(incident.id)} as resolved?`}
        confirmText="Mark Resolved"
        cancelText="Cancel"
        variant="success"
        iconPreset="accept"
        tone="light"
      />
    </div>
  );
};

export default IncidentDetailView;
