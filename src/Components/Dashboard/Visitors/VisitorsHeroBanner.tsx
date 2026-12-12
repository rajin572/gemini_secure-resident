import { Plus, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseHeroBanner from "@/Components/ui/CustomUi/ReuseHeroBanner";
import { useGetMeQuery } from "@/redux/features/auth/authApi";

const VisitorsHeroBanner = () => {
  const { data: meData } = useGetMeQuery();
  const resident = meData?.data?.resident;
  const location = [
    resident?.lot_number && `Lot ${resident.lot_number}`,
    resident?.community?.name,
  ]
    .filter(Boolean)
    .join(" | ");

  return (
    <ReuseHeroBanner
      icon={<Users className="size-6" />}
      title="Visitors"
      description={
        location
          ? `Manage and track your visitors · ${location}`
          : "Manage and track your visitors"
      }
      action={
        <Button
          asChild
          className="h-11 w-full rounded-lg bg-[#0d5bff] px-5 text-sm font-semibold text-white hover:bg-[#0a4ad6] sm:w-auto"
        >
          <Link to="/admin/visitors/add">
            <Plus className="size-4" />
            <span>Add New Visitor</span>
          </Link>
        </Button>
      }
    />
  );
};

export default VisitorsHeroBanner;
