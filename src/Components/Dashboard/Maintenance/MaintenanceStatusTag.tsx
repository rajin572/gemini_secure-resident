import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { MaintenanceStatus } from "@/types";
import { MAINTENANCE_STATUS_META } from "./maintenanceConstants";

interface MaintenanceStatusTagProps {
  status: MaintenanceStatus;
  className?: string;
}

const MaintenanceStatusTag = ({ status, className }: MaintenanceStatusTagProps) => {
  const meta = MAINTENANCE_STATUS_META[status] ?? MAINTENANCE_STATUS_META.pending;

  return (
    <Tag
      className={cn(
        "whitespace-nowrap rounded-md border px-3 py-1",
        meta.className,
        className
      )}
    >
      {meta.label}
    </Tag>
  );
};

export default MaintenanceStatusTag;
