import { Phone } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import { IMaintenanceTicket } from "@/types";
import { MANAGEMENT_PHONE } from "./maintenanceConstants";
// import { useMarkMaintenanceCompletedMutation } from "@/redux/features/maintenance/maintenanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface TicketDetailActionsProps {
  ticket: IMaintenanceTicket;
}

const TicketDetailActions = ({ ticket }: TicketDetailActionsProps) => {
  const navigate = useNavigate();

  // TODO: wire to useMarkMaintenanceCompletedMutation once the endpoint exists.
  // const [markCompleted] = useMarkMaintenanceCompletedMutation();

  const handleMarkCompleted = async () => {
    // const res = await tryCatchWrapper(
    //   markCompleted,
    //   { params: { ticketCode: ticket.ticketCode } },
    //   { toastLoadingMessage: "Updating ticket..." }
    // );
    // if (res?.success) {
    //   navigate("/admin/maintenance");
    // }
    navigate("/admin/maintenance");
  };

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
        {ticket.status !== "COMPLETED" && (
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
