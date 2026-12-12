import { useParams } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import AttachmentThumbnails from "@/Components/ui/CustomUi/AttachmentViewer/AttachmentThumbnails";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import TicketDetailHeader from "@/Components/Dashboard/Maintenance/TicketDetailHeader";
import TicketTimeline from "@/Components/Dashboard/Maintenance/TicketTimeline";
import TicketDetailActions from "@/Components/Dashboard/Maintenance/TicketDetailActions";
import { useGetMaintenanceDetailsQuery } from "@/redux/features/maintenance/maintenanceApi";

const MaintenanceDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isFetching } = useGetMaintenanceDetailsQuery(id ?? "", {
    skip: !id,
    refetchOnMountOrArgChange: true,
  });
  const ticket = data?.data;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/maintenance" label="Back to Maintenance" />
      {isFetching ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : !ticket ? (
        <div className="py-10 text-center text-sm text-slate-500">
          Maintenance request not found.
        </div>
      ) : (
        <ReuseCard className="max-w-3xl overflow-hidden">
          <TicketDetailHeader ticket={ticket} />
          <div className="p-5 sm:p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
              Description
            </h3>
            <p className="mt-1.5 whitespace-pre-line text-sm text-black">
              {ticket.description}
            </p>
            {!!ticket.attachments?.length && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
                  Attachments
                </h3>
                <AttachmentThumbnails files={ticket.attachments} className="mt-2" />
              </div>
            )}
            {!!ticket.logs?.length && (
              <div className="mt-6">
                <TicketTimeline events={ticket.logs} />
              </div>
            )}
            <TicketDetailActions ticket={ticket} />
          </div>
        </ReuseCard>
      )}
    </PageWraper>
  );
};

export default MaintenanceDetailPage;
