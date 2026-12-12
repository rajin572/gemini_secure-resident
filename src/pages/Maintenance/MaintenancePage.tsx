import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import MaintenanceHeroBanner from "@/Components/Dashboard/Maintenance/MaintenanceHeroBanner";
import MaintenanceStatsGrid from "@/Components/Dashboard/Maintenance/MaintenanceStatsGrid";
import MaintenanceListCard from "@/Components/Dashboard/Maintenance/MaintenanceListCard";
import { MAINTENANCE_LIST_LIMIT } from "@/Components/Dashboard/Maintenance/maintenanceConstants";
import { useGetMaintenanceRequestsQuery } from "@/redux/features/maintenance/maintenanceApi";
import { IMaintenanceCounts, MaintenanceTab } from "@/types";

const EMPTY_COUNTS: IMaintenanceCounts = {
  pending: 0,
  in_progress: 0,
  completed: 0,
  requires_action: 0,
};

const MaintenancePage = () => {
  const [activeTab, setActiveTab] = useState<MaintenanceTab>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, isFetching } = useGetMaintenanceRequestsQuery(
    {
      page: currentPage,
      per_page: MAINTENANCE_LIST_LIMIT,
      status: activeTab !== "all" ? activeTab : undefined,
      search: search.length > 0 ? search : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );

  const requests = data?.data?.requests;

  const handleTabChange = (tab: MaintenanceTab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <MaintenanceHeroBanner />
      <MaintenanceStatsGrid counts={data?.data?.counts ?? EMPTY_COUNTS} />
      <MaintenanceListCard
        tickets={requests?.data ?? []}
        total={requests?.total ?? 0}
        isFetching={isFetching}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onSearch={setSearch}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </PageWraper>
  );
};

export default MaintenancePage;
