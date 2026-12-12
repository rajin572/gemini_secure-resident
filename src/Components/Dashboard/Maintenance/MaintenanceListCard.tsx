import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IMaintenanceRequest, MaintenanceTab } from "@/types";
import MaintenanceTable from "./MaintenanceTable";
import { MAINTENANCE_TABS } from "./maintenanceConstants";

interface MaintenanceListCardProps {
  tickets: IMaintenanceRequest[];
  total: number;
  isFetching: boolean;
  activeTab: MaintenanceTab;
  onTabChange: (tab: MaintenanceTab) => void;
  onSearch: (value: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

const MaintenanceListCard = ({
  tickets,
  total,
  isFetching,
  activeTab,
  onTabChange,
  onSearch,
  currentPage,
  setCurrentPage,
}: MaintenanceListCardProps) => {
  return (
    <ReuseCard className="overflow-hidden">
      <div className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-1 overflow-x-auto px-1">
          <ReuseTabs
            options={MAINTENANCE_TABS}
            value={activeTab}
            onChange={(value) => onTabChange(value as MaintenanceTab)}
            className="gap-2 bg-transparent p-0"
            activeTabClassName="rounded-lg bg-[#0f172b] px-3 py-2 text-xs font-semibold text-white"
            inactiveTabClassName="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-black hover:bg-slate-200"
          />
        </div>
        <ReuseSearchInput
          className="w-full lg:w-80"
          placeholder="Search maintenance..."
          setSearch={onSearch}
          setPage={setCurrentPage}
          inputClassName="h-10! rounded-lg! border-slate-200! bg-white! text-sm! text-black! placeholder:text-slate-400!"
        />
      </div>

      <div className="border-t border-slate-200">
        {isFetching ? (
          <div className="flex justify-center py-20">
            <SpinLoader />
          </div>
        ) : tickets.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            No maintenance requests found.
          </div>
        ) : (
          <MaintenanceTable
            data={tickets}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            total={total}
          />
        )}
      </div>
    </ReuseCard>
  );
};

export default MaintenanceListCard;
