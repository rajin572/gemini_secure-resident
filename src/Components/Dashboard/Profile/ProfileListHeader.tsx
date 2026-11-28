import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";

interface ProfileListHeaderProps {
  title: string;
  description: string;
  addLabel: string;
  addTo: string;
}

const ProfileListHeader = ({
  title,
  description,
  addLabel,
  addTo,
}: ProfileListHeaderProps) => {
  return (
    <div className="flex max-w-3xl flex-col gap-3 min-[480px]:flex-row min-[480px]:items-end min-[480px]:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          {title}
        </h1>
        <p className="text-sm text-black">{description}</p>
      </div>
      <Button
        asChild
        className="h-9 rounded-md bg-[#0d5bff] px-4 text-sm font-semibold text-white hover:bg-[#0a4ad6]"
      >
        <Link to={addTo}>
          <Plus className="size-4" />
          <span>{addLabel}</span>
        </Link>
      </Button>
    </div>
  );
};

export default ProfileListHeader;
