import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { INCIDENT_STATUS_META, getIncidentStatus } from "./incidentConstants";

interface IncidentStatusTagProps {
  status: string;
  onDark?: boolean;
  className?: string;
}

const IncidentStatusTag = ({ status, onDark, className }: IncidentStatusTagProps) => {
  const meta = INCIDENT_STATUS_META[getIncidentStatus(status)];
  return (
    <Tag
      className={cn(
        "shrink-0 rounded-md px-3 py-1 text-xs font-medium",
        onDark ? meta.headerClassName : meta.className,
        className
      )}
    >
      {meta.label}
    </Tag>
  );
};

export default IncidentStatusTag;
