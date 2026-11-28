import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { ICommunityIncidentItem } from "@/types";

interface IncidentStatsRowProps {
  incidents: ICommunityIncidentItem[];
}

const IncidentStatsRow = ({ incidents }: IncidentStatsRowProps) => {
  const stats = [
    { label: "All Reports", value: incidents.length, className: "text-black" },
    {
      label: "In Progress",
      value: incidents.filter((i) => i.status === "In Progress").length,
      className: "text-[#c2410c]",
    },
    {
      label: "Completed",
      value: incidents.filter((i) => i.status === "Completed").length,
      className: "text-[#009966]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <ReuseCard key={stat.label} className="px-5 py-4">
          <p className="text-sm text-black">{stat.label}</p>
          <p className={`mt-1 text-3xl font-semibold ${stat.className}`}>
            {stat.value}
          </p>
        </ReuseCard>
      ))}
    </div>
  );
};

export default IncidentStatsRow;
