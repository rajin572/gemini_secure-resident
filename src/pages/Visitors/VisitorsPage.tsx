import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import VisitorsHeroBanner from "@/Components/Dashboard/Visitors/VisitorsHeroBanner";
import VisitorStatsGrid from "@/Components/Dashboard/Visitors/VisitorStatsGrid";
import VisitorListCard from "@/Components/Dashboard/Visitors/VisitorListCard";
import {
  DUMMY_VISITORS,
  DUMMY_VISITOR_SUMMARY,
} from "@/Components/Dashboard/Visitors/visitorDummyData";
import { VisitorListTab } from "@/types";
// import { useGetVisitorsQuery } from "@/redux/features/visitor/visitorApi";
// import { VISITOR_LIST_LIMIT } from "@/Components/Dashboard/Visitors/visitorConstants";

const VisitorsPage = () => {
  const [activeTab, setActiveTab] = useState<VisitorListTab>("all");
  const [currentPage, setCurrentPage] = useState(1);
  // TODO: change to `const [search, setSearch]` when wiring useGetVisitorsQuery.
  const [, setSearch] = useState("");

  // TODO: wire to useGetVisitorsQuery once the endpoint exists.
  // const { data, isFetching } = useGetVisitorsQuery(
  //   {
  //     page: currentPage,
  //     limit: VISITOR_LIST_LIMIT,
  //     searchTerm: search.length > 0 ? search : undefined,
  //     status: activeTab !== "all" ? activeTab : undefined,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const visitors = data?.data?.data ?? [];
  // const summary = data?.data?.summary ?? { expected: 0, onSite: 0, departed: 0, expired: 0 };
  // const total = data?.data?.meta?.total ?? 0;
  const isFetching = false;
  const visitors = DUMMY_VISITORS;
  const summary = DUMMY_VISITOR_SUMMARY;
  const total = visitors.length;

  return (
    <PageWraper className="min-h-0 space-y-5 p-4 sm:p-6 lg:p-8">
      <VisitorsHeroBanner />
      <VisitorStatsGrid summary={summary} />
      <VisitorListCard
        visitors={visitors}
        summary={summary}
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

export default VisitorsPage;
