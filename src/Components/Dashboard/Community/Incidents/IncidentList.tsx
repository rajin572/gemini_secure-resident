import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { ICommunityIncidentItem } from "@/types";
import IncidentStatusTag from "./IncidentStatusTag";

interface IncidentListProps {
  incidents: ICommunityIncidentItem[];
  onOpen: (incidentId: string) => void;
}

const IncidentList = ({ incidents, onOpen }: IncidentListProps) => {
  if (incidents.length === 0) {
    return (
      <ReuseCard className="py-10 text-center text-sm text-black">
        No incident reports found.
      </ReuseCard>
    );
  }

  return (
    <ReuseCard className="divide-y divide-slate-200 overflow-hidden">
      {incidents.map((incident) => (
        <button
          key={incident._id}
          type="button"
          onClick={() => onOpen(incident._id)}
          className="flex w-full cursor-pointer items-start justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50"
        >
          <div className="min-w-0 space-y-1 text-sm text-black">
            <p className="font-semibold">
              <span className="mr-2 font-mono text-xs font-bold text-[#e7000b]">
                {incident.code}
              </span>
              {incident.title}
            </p>
            <p>{incident.location}</p>
            <p>{incident.description}</p>
          </div>
          <IncidentStatusTag status={incident.status} />
        </button>
      ))}
    </ReuseCard>
  );
};

export default IncidentList;
