import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import TicketDetailHeader from "@/Components/Dashboard/Maintenance/TicketDetailHeader";
import TicketTimeline from "@/Components/Dashboard/Maintenance/TicketTimeline";
import TicketDetailActions from "@/Components/Dashboard/Maintenance/TicketDetailActions";
import { getDummyTicket } from "@/Components/Dashboard/Maintenance/maintenanceDummyData";
// import { useGetMaintenanceDetailsQuery } from "@/redux/features/maintenance/maintenanceApi";
// import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";

const MaintenanceDetailPage = () => {
  const { ticketCode } = useParams<{ ticketCode: string }>();

  // TODO: wire to useGetMaintenanceDetailsQuery once the endpoint exists.
  // const { data, isFetching } = useGetMaintenanceDetailsQuery(ticketCode ?? "", {
  //   skip: !ticketCode,
  //   refetchOnMountOrArgChange: true,
  // });
  // if (isFetching || !data?.data) {
  //   return <div className="flex justify-center py-20"><SpinLoader /></div>;
  // }
  // const ticket = data.data;
  const ticket = getDummyTicket(ticketCode);

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/maintenance" label="Back to Maintenance" />
      <ReuseCard className="max-w-3xl overflow-hidden">
        <TicketDetailHeader ticket={ticket} />
        <div className="p-5 sm:p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
            Description
          </h3>
          <p className="mt-1.5 text-sm text-black">{ticket.description}</p>
          <div className="mt-6">
            <TicketTimeline events={ticket.timeline} />
          </div>
          <TicketDetailActions ticket={ticket} />
        </div>
      </ReuseCard>
    </PageWraper>
  );
};

export default MaintenanceDetailPage;
