import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { cn } from "@/lib/utils";
import { VisitorStatus } from "@/types";
import { getVisitorStatusMeta } from "./visitorUtils";

interface VisitorStatusTagProps {
  status: VisitorStatus;
  className?: string;
}

const VisitorStatusTag = ({ status, className }: VisitorStatusTagProps) => {
  const meta = getVisitorStatusMeta(status);

  return (
    <Tag className={cn("rounded-md px-3 py-1.5", meta.className, className)}>
      {meta.label}
    </Tag>
  );
};

export default VisitorStatusTag;
