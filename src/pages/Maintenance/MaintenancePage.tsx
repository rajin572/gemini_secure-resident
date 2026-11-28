import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import MaintenanceHeroBanner from "@/Components/Dashboard/Maintenance/MaintenanceHeroBanner";
import MaintenanceStatsGrid from "@/Components/Dashboard/Maintenance/MaintenanceStatsGrid";
import MaintenanceListCard from "@/Components/Dashboard/Maintenance/MaintenanceListCard";
import {
  DUMMY_MAINTENANCE_SUMMARY,
  DUMMY_MAINTENANCE_TICKETS,
} from "@/Components/Dashboard/Maintenance/maintenanceDummyData";
import { MaintenanceTab } from "@/types";
// import { useGetMaintenanceTicketsQuery } from "@/redux/features/maintenance/maintenanceApi";
// import { MAINTENANCE_LIST_LIMIT } from "@/Components/Dashboard/Maintenance/maintenanceConstants";

const MaintenancePage = () => {
  const [activeTab, setActiveTab] = useState<MaintenanceTab>("all");
  const [currentPage, setCurrentPage] = useState(1);
  // TODO: change to `const [search, setSearch]` when wiring useGetMaintenanceTicketsQuery.
  const [, setSearch] = useState("");

  // TODO: wire to useGetMaintenanceTicketsQuery once the endpoint exists.
  // const { data, isFetching } = useGetMaintenanceTicketsQuery(
  //   {
  //     page: currentPage,
  //     limit: MAINTENANCE_LIST_LIMIT,
  //     searchTerm: search.length > 0 ? search : undefined,
  //     status: activeTab !== "all" ? activeTab : undefined,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const tickets = data?.data?.data ?? [];
  // const summary = data?.data?.summary ?? { pending: 0, inProgress: 0, completed: 0, requiresAction: 0 };
  // const total = data?.data?.meta?.total ?? 0;
  const isFetching = false;
  const tickets = DUMMY_MAINTENANCE_TICKETS;
  const summary = DUMMY_MAINTENANCE_SUMMARY;
  const total = tickets.length;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <MaintenanceHeroBanner />
      <MaintenanceStatsGrid summary={summary} />
      <MaintenanceListCard
        tickets={tickets}
        total={total}
        isFetching={isFetching}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onSearch={setSearch}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </PageWraper>
  );
};

export default MaintenancePage;
