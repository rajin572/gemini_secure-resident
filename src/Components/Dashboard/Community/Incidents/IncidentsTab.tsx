import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { ICommunityIncidentItem } from "@/types";
import { cn } from "@/lib/utils";
import IncidentDetailView from "./IncidentDetailView";
import IncidentList from "./IncidentList";
import IncidentStatsRow from "./IncidentStatsRow";
import ReportIncidentForm from "./ReportIncidentForm";
import {
  INCIDENT_FILTERS,
  INCIDENT_FILTER_TO_STATUS,
  TIncidentFilter,
} from "./incidentConstants";

interface IncidentsTabProps {
  incidents: ICommunityIncidentItem[];
  initialIncidentId?: string;
  initialReporting?: boolean;
}

const IncidentsTab = ({
  incidents,
  initialIncidentId,
  initialReporting = false,
}: IncidentsTabProps) => {
  const [filter, setFilter] = useState<TIncidentFilter>("All");
  const [selectedId, setSelectedId] = useState<string | undefined>(
    initialIncidentId
  );
  const [isReporting, setIsReporting] = useState(initialReporting);

  const selected = incidents.find((incident) => incident._id === selectedId);

  if (isReporting) {
    return (
      <ReportIncidentForm
        onBack={() => setIsReporting(false)}
        onSubmitted={() => setIsReporting(false)}
      />
    );
  }

  if (selected) {
    return (
      <IncidentDetailView
        incident={selected}
        onBack={() => setSelectedId(undefined)}
      />
    );
  }

  const visibleIncidents =
    filter === "All"
      ? incidents
      : incidents.filter(
          (incident) => incident.status === INCIDENT_FILTER_TO_STATUS[filter]
        );

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-black">
            Incident Reports
          </h2>
          <p className="mt-0.5 text-sm text-black">
            Report suspicious activity, security threats, accidents, or community
            concerns.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setIsReporting(true)}
          className="h-10 shrink-0 self-start rounded-md bg-[#e7000b] px-4 text-sm font-semibold text-white hover:bg-[#c10007]"
        >
          <Plus className="size-4" />
          Report Issue
        </Button>
      </div>

      <IncidentStatsRow incidents={incidents} />

      <div className="flex flex-wrap items-center gap-2">
        {INCIDENT_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors",
              filter === item
                ? "bg-[#101828] text-white"
                : "bg-transparent text-black hover:bg-white"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <IncidentList incidents={visibleIncidents} onOpen={setSelectedId} />
    </div>
  );
};

export default IncidentsTab;
