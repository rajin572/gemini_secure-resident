import ReuseTabs, { ReuseTabOption } from "@/Components/ui/CustomUi/ReuseTabs";
import { TCommunityTab } from "@/types";

interface CommunityTabBarProps {
  activeTab: TCommunityTab;
  onChange: (tab: TCommunityTab) => void;
  amenitiesCount: number;
  noticesCount: number;
}

const CommunityTabBar = ({
  activeTab,
  onChange,
  amenitiesCount,
  noticesCount,
}: CommunityTabBarProps) => {
  const options: ReuseTabOption[] = [
    { label: "All Updates", value: "all" },
    { label: `Amenities (${amenitiesCount})`, value: "amenities" },
    { label: `Notices (${noticesCount})`, value: "notices" },
    { label: "E-Voting", value: "voting" },
    { label: "Incidents", value: "incidents" },
    { label: "Meetings", value: "meetings" },
    { label: "Bylaws", value: "bylaws" },
  ];

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-2xs overflow-x-auto">
      <ReuseTabs
        options={options}
        value={activeTab}
        onChange={(value) => onChange(value as TCommunityTab)}
        className="bg-transparent p-0 gap-1 flex-nowrap"
        activeTabClassName="bg-[#0d5ef4] text-white rounded-lg px-3.5 py-2 text-xs font-semibold shadow-2xs"
        inactiveTabClassName="text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-lg px-3.5 py-2 text-xs font-medium"
      />
    </div>
  );
};

export default CommunityTabBar;
