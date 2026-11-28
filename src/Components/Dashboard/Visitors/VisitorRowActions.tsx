import { QrCode } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import { IVisitor } from "@/types";
import VisitorStatusTag from "./VisitorStatusTag";

interface VisitorRowActionsProps {
  visitor: IVisitor;
}

const VisitorRowActions = ({ visitor }: VisitorRowActionsProps) => {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2 sm:flex-nowrap">
      <VisitorStatusTag status={visitor.status} />
      <Button
        asChild
        variant="outline"
        size="sm"
        className="h-8 rounded-md border-slate-200 bg-white px-3 text-xs font-medium text-black shadow-none hover:bg-slate-50 hover:text-black"
      >
        <Link to={`/admin/visitors/${visitor._id}/pass`}>
          <QrCode className="size-3.5 text-black" />
          <span>Pass</span>
        </Link>
      </Button>
      <Button
        asChild
        size="sm"
        className="h-8 rounded-md bg-[#0f172b] px-3 text-xs font-semibold text-white hover:bg-slate-800"
      >
        <Link to={`/admin/visitors/${visitor._id}/track`}>Track</Link>
      </Button>
    </div>
  );
};

export default VisitorRowActions;
