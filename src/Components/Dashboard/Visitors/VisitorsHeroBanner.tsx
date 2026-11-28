import { Plus, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseHeroBanner from "@/Components/ui/CustomUi/ReuseHeroBanner";
import { DUMMY_COMMUNITY_NAME } from "./visitorDummyData";

const VisitorsHeroBanner = () => {
  return (
    <ReuseHeroBanner
      icon={<Users className="size-6" />}
      title="Visitors"
      description={`Manage and track your visitors · Lot 125 | ${DUMMY_COMMUNITY_NAME}`}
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
