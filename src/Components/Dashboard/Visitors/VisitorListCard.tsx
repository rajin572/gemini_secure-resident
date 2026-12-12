import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseTabs, { ReuseTabOption } from "@/Components/ui/CustomUi/ReuseTabs";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IVisitor, IVisitorCounts, VisitorListTab } from "@/types";
import VisitorTable from "./VisitorTable";
import { VISITOR_TAB_LABELS } from "./visitorConstants";

interface VisitorListCardProps {
  visitors: IVisitor[];
  counts: IVisitorCounts;
  total: number;
  isFetching: boolean;
  activeTab: VisitorListTab;
  onTabChange: (tab: VisitorListTab) => void;
  onSearch: (value: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

const VisitorListCard = ({
  visitors,
  counts,
  total,
  isFetching,
  activeTab,
  onTabChange,
  onSearch,
  currentPage,
  setCurrentPage,
}: VisitorListCardProps) => {
  const tabOptions: ReuseTabOption[] = VISITOR_TAB_LABELS.map((tab) => ({
    value: tab.value,
    label: tab.countKey ? `${tab.label} (${counts[tab.countKey]})` : tab.label,
  }));

  return (
    <ReuseCard className="overflow-hidden">
      <div className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-1 overflow-x-auto px-1">
          <ReuseTabs
            options={tabOptions}
            value={activeTab}
            onChange={(value) => onTabChange(value as VisitorListTab)}
            className="gap-2 bg-transparent p-0"
            activeTabClassName="rounded-lg bg-[#0d5bff] px-3 py-2 text-xs font-semibold text-white"
            inactiveTabClassName="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-black hover:bg-slate-200"
          />
        </div>
        <ReuseSearchInput
          className="w-full lg:w-80"
          placeholder="Search visitor by name, plate, or pass code"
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
        ) : visitors.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            No visitors found.
          </div>
        ) : (
          <VisitorTable
            data={visitors}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            total={total}
          />
        )}
      </div>
    </ReuseCard>
  );
};

export default VisitorListCard;
