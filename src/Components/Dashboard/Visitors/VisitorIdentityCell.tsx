import { IVisitor } from "@/types";
import {
  formatVehicleLabel,
  formatVisitorCategory,
  formatVisitWindow,
  getInitials,
} from "./visitorUtils";

interface VisitorIdentityCellProps {
  visitor: IVisitor;
}

const VisitorIdentityCell = ({ visitor }: VisitorIdentityCellProps) => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#2b4478] bg-[#07214b] text-sm font-semibold text-white">
        {getInitials(visitor.full_name)}
      </div>
      <div className="min-w-0">
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-[15px] font-semibold text-black">
            {visitor.full_name}
          </span>
          <span className="text-xs text-black">
            {`· ${formatVisitorCategory(visitor)}`}
          </span>
          <span className="text-xs text-black">{visitor.pass_number}</span>
        </p>
        <p className="mt-1 text-[13px] text-black">
          {formatVehicleLabel(visitor)}
          <span className="mx-2">&middot;</span>
          {formatVisitWindow(visitor)}
        </p>
      </div>
    </div>
  );
};

export default VisitorIdentityCell;
