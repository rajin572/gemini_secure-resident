import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import AddVisitorForm from "@/Components/Dashboard/Visitors/AddVisitorForm";

const AddVisitorPage = () => {
  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to="/admin/visitors" label="Back to Visitors" />
      <AddVisitorForm />
    </PageWraper>
  );
};

export default AddVisitorPage;
