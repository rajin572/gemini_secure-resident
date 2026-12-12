import { Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import { IMaintenanceRequest } from "@/types";
import MaintenanceStatusTag from "./MaintenanceStatusTag";

interface TicketDetailActionsProps {
  ticket: IMaintenanceRequest;
}

const TicketDetailActions = ({ ticket }: TicketDetailActionsProps) => {
  const vendorPhone = ticket.vendor?.phone;

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
      <div className="flex flex-wrap items-center gap-3">
        {vendorPhone && (
          <Button
            asChild
            className="h-10 rounded-md bg-[#155dfc] px-4 text-sm font-semibold text-white hover:bg-[#0f4fe0]"
          >
            <a href={`tel:${vendorPhone}`}>
              <Phone className="size-4" />
              <span>Call Management</span>
            </a>
          </Button>
        )}
        {/* Only management closes a ticket, so residents see its status instead of an action. */}
        <MaintenanceStatusTag
          status={ticket.status}
          className="inline-flex h-10 items-center px-4 text-sm font-semibold"
        />
      </div>
      <Button
        asChild
        variant="outline"
        className="h-10 rounded-md border-slate-200 bg-white px-4 text-sm font-medium text-black shadow-none hover:bg-slate-50 hover:text-black"
      >
        <Link to="/admin/maintenance">Close Incident View</Link>
      </Button>
    </div>
  );
};

export default TicketDetailActions;
