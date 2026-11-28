import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { TIncidentStatus } from "@/types";
import { cn } from "@/lib/utils";

interface IncidentStatusTagProps {
  status: TIncidentStatus;
  className?: string;
}

const IncidentStatusTag = ({ status, className }: IncidentStatusTagProps) => {
  return (
    <Tag
      theme={status === "Completed" ? "success" : "warning"}
      className={cn(
        "shrink-0 rounded-md px-3 py-1 text-xs font-medium",
        status === "Completed"
          ? "bg-emerald-50 text-[#009966]"
          : "bg-amber-50 text-[#c2410c]",
        className
      )}
    >
      {status}
    </Tag>
  );
};

export default IncidentStatusTag;
