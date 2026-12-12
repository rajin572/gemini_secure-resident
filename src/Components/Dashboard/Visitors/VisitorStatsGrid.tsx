import ReuseStatCard from "@/Components/ui/CustomUi/ReuseStatCard";
import { IVisitorCounts } from "@/types";
import { VISITOR_STAT_CARDS } from "./visitorConstants";

interface VisitorStatsGridProps {
  counts: IVisitorCounts;
}

const VisitorStatsGrid = ({ counts }: VisitorStatsGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
      {VISITOR_STAT_CARDS.map((card) => (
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

export default VisitorStatsGrid;
