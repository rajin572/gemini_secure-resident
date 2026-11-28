import { useLocation } from "react-router-dom";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseBackLink from "@/Components/ui/CustomUi/ReuseBackLink";
import AddCardForm from "@/Components/Dashboard/Dues/AddCardForm";

const DEFAULT_BACK_ROUTE = "/admin/dues/autopay";

const AddCardPage = () => {
  const location = useLocation();
  const backTo =
    (location.state as { from?: string } | null)?.from ?? DEFAULT_BACK_ROUTE;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <ReuseBackLink to={backTo} label="Back" />
      <AddCardForm backTo={backTo} />
    </PageWraper>
  );
};

export default AddCardPage;
