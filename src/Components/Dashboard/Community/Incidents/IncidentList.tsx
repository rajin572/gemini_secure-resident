import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IIncidentReport } from "@/types";
import { formatReceiptDateTime } from "@/utils/dateFormet";
import IncidentStatusTag from "./IncidentStatusTag";
import { formatIncidentCode } from "./incidentConstants";

interface IncidentListProps {
  incidents: IIncidentReport[];
  onOpen: (incidentId: number) => void;
}

const IncidentList = ({ incidents, onOpen }: IncidentListProps) => {
  if (incidents.length === 0) {
    return (
      <ReuseCard className="py-10 text-center text-sm text-secondbase-color">
        No incident reports found.
      </ReuseCard>
    );
  }

  return (
    <ReuseCard className="divide-y divide-slate-200 overflow-hidden">
      {incidents.map((incident) => (
        <button
          key={incident.id}
          type="button"
          onClick={() => onOpen(incident.id)}
          className="flex w-full cursor-pointer items-start justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50"
        >
          <div className="min-w-0 space-y-1 text-sm text-black">
            <p className="font-semibold">
              <span className="mr-2 font-mono text-xs font-bold text-[#e7000b]">
                {formatIncidentCode(incident.id)}
              </span>
              {incident.classification}
            </p>
            <p>
              {incident.location_details} · {formatReceiptDateTime(incident.created_at)}
            </p>
            <p className="line-clamp-2">{incident.details}</p>
          </div>
          <IncidentStatusTag status={incident.status} />
        </button>
      ))}
    </ReuseCard>
  );
};

export default IncidentList;
