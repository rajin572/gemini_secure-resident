import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import VisitorsHeroBanner from "@/Components/Dashboard/Visitors/VisitorsHeroBanner";
import VisitorStatsGrid from "@/Components/Dashboard/Visitors/VisitorStatsGrid";
import VisitorListCard from "@/Components/Dashboard/Visitors/VisitorListCard";
import {
  EMPTY_VISITOR_COUNTS,
  VISITOR_LIST_LIMIT,
} from "@/Components/Dashboard/Visitors/visitorConstants";
import { useGetVisitorsQuery } from "@/redux/features/visitor/visitorApi";
import { VisitorListTab } from "@/types";

const VisitorsPage = () => {
  const [activeTab, setActiveTab] = useState<VisitorListTab>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, isFetching } = useGetVisitorsQuery(
    {
      page: currentPage,
      per_page: VISITOR_LIST_LIMIT,
      tab: activeTab !== "all" ? activeTab : undefined,
      search: search.length > 0 ? search : undefined,
    },
    { refetchOnMountOrArgChange: true }
  );

  const counts = data?.data?.counts ?? EMPTY_VISITOR_COUNTS;
  const visitors = data?.data?.visitors;

  const handleTabChange = (tab: VisitorListTab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <VisitorsHeroBanner />
      <VisitorStatsGrid counts={counts} />
      <VisitorListCard
        visitors={visitors?.data ?? []}
        counts={counts}
        total={visitors?.total ?? 0}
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

export default VisitorsPage;
