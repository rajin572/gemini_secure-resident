import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseHeroBanner from "@/Components/ui/CustomUi/ReuseHeroBanner";

const MaintenanceHeroBanner = () => {
  return (
    <ReuseHeroBanner
      title="Maintenance"
      description="Report and track community maintenance requests quickly and easily."
      action={
        <Button
          asChild
          className="h-11 w-full rounded-lg bg-[#0d5bff] px-5 text-sm font-semibold text-white hover:bg-[#0a4ad6] sm:w-auto"
        >
          <Link to="/admin/maintenance/new">
            <Plus className="size-4" />
            <span>New Maintenance Request</span>
          </Link>
        </Button>
      }
    />
  );
};

export default MaintenanceHeroBanner;
