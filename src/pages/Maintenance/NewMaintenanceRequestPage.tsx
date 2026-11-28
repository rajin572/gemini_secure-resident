import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import MaintenanceRequestForm from "@/Components/Dashboard/Maintenance/MaintenanceRequestForm";

const NewMaintenanceRequestPage = () => {
  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/maintenance" label="Back to Maintenance" />
      <MaintenanceRequestForm />
    </PageWraper>
  );
};

export default NewMaintenanceRequestPage;
