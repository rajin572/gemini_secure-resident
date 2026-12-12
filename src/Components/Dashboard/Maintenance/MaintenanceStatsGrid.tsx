import ReuseStatCard from "@/Components/ui/CustomUi/ReuseStatCard";
import { IMaintenanceCounts } from "@/types";
import { MAINTENANCE_STAT_CARDS } from "./maintenanceConstants";

interface MaintenanceStatsGridProps {
  counts: IMaintenanceCounts;
}

const MaintenanceStatsGrid = ({ counts }: MaintenanceStatsGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-3">
      {MAINTENANCE_STAT_CARDS.map((card) => (
        <ReuseStatCard
          key={card.key}
          label={card.label}
          value={counts[card.key]}
          icon={card.icon}
          iconClassName={card.iconClassName}
        />
      ))}
    </div>
  );
};

export default MaintenanceStatsGrid;
