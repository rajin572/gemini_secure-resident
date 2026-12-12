import { useGetMeQuery } from "@/redux/features/auth/authApi";
import { IMaintenanceRequest } from "@/types";
import MaintenanceStatusTag from "./MaintenanceStatusTag";
import { formatTicketLocation } from "./maintenanceUtils";

interface TicketDetailHeaderProps {
  ticket: IMaintenanceRequest;
}

const TicketDetailHeader = ({ ticket }: TicketDetailHeaderProps) => {
  const { data: meData } = useGetMeQuery();
  const communityName = meData?.data?.resident?.community?.name;

  return (
    <div className="flex flex-col gap-3 bg-[#082554] px-5 py-5 text-white min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between sm:px-6">
      <div className="min-w-0">
        <p className="wrap-break-word font-mono text-sm text-white/80">
          {`ID: ${ticket.ticket_number} · ${ticket.category}`}
        </p>
        <h2 className="mt-1 text-2xl font-semibold leading-tight">
          {ticket.issue_title}
        </h2>
        <p className="mt-1 text-sm text-white/90">
          {formatTicketLocation(ticket, communityName)}
        </p>
      </div>
      <MaintenanceStatusTag
        status={ticket.status}
        className="shrink-0 self-start"
      />
    </div>
  );
};

export default TicketDetailHeader;
