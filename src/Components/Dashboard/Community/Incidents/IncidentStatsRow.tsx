import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IIncidentCounts } from "@/types";

interface IncidentStatsRowProps {
  counts: IIncidentCounts;
}

const IncidentStatsRow = ({ counts }: IncidentStatsRowProps) => {
  const stats = [
    { label: "All Reports", value: counts.all, className: "text-black" },
    { label: "Pending", value: counts.pending, className: "text-black" },
    { label: "In Progress", value: counts.in_progress, className: "text-[#c2410c]" },
    { label: "Completed", value: counts.completed, className: "text-[#009966]" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <ReuseCard key={stat.label} className="px-5 py-4">
          <p className="text-sm text-black">{stat.label}</p>
          <p className={`mt-1 text-3xl font-semibold ${stat.className}`}>
            {stat.value ?? 0}
          </p>
        </ReuseCard>
      ))}
    </div>
  );
};

export default IncidentStatsRow;
