import { LucideIcon } from "lucide-react";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { cn } from "@/lib/utils";

interface ReuseStatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  iconClassName: string;
}

const ReuseStatCard = ({
  label,
  value,
  icon: Icon,
  iconClassName,
}: ReuseStatCardProps) => {
  return (
    <ReuseCard className="flex items-start justify-between gap-3 p-5">
      <div>
        <p className="text-sm font-semibold text-black">{label}</p>
        <p className="mt-2 text-3xl font-semibold leading-none text-black">
          {value}
        </p>
      </div>
      <div
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl",
          iconClassName
        )}
      >
        <Icon className="size-5" />
      </div>
    </ReuseCard>
  );
};

export default ReuseStatCard;
