import { Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import { IMaintenanceRequest } from "@/types";
import { MANAGEMENT_PHONE } from "./maintenanceConstants";

interface TicketDetailActionsProps {
  ticket: IMaintenanceRequest;
}

const TicketDetailActions = ({ ticket }: TicketDetailActionsProps) => {
  // No resident "mark completed" endpoint has been provided yet.
  const handleMarkCompleted = () =>
    toast.info("Marking a request as completed is not available yet.");

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          asChild
          className="h-10 rounded-md bg-[#155dfc] px-4 text-sm font-semibold text-white hover:bg-[#0f4fe0]"
        >
          <a href={`tel:${MANAGEMENT_PHONE}`}>
            <Phone className="size-4" />
            <span>Call Management</span>
          </a>
        </Button>
        {ticket.status !== "completed" && (
          <Button
            type="button"
            variant="outline"
            onClick={handleMarkCompleted}
            className="h-10 rounded-md border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-emerald-800 shadow-none hover:bg-emerald-100 hover:text-emerald-800"
          >
            Mark Completed
          </Button>
        )}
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
