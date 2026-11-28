import ReuseStatCard from "@/Components/ui/CustomUi/ReuseStatCard";
import { IMaintenanceSummary } from "@/types";
import { MAINTENANCE_STAT_CARDS } from "./maintenanceConstants";

interface MaintenanceStatsGridProps {
  summary: IMaintenanceSummary;
}

const MaintenanceStatsGrid = ({ summary }: MaintenanceStatsGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
      {MAINTENANCE_STAT_CARDS.map((card) => (
        <ReuseStatCard
          key={card.key}
          label={card.label}
          value={summary[card.key]}
          icon={card.icon}
          iconClassName={card.iconClassName}
        />
      ))}
    </div>
  );
};

export default MaintenanceStatsGrid;
