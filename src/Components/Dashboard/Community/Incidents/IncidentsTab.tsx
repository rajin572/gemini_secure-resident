import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { useGetIncidentsQuery } from "@/redux/features/incident/incidentApi";
import { IIncidentCounts, TIncidentTab } from "@/types";
import { cn } from "@/lib/utils";
import IncidentDetailView from "./IncidentDetailView";
import IncidentList from "./IncidentList";
import IncidentStatsRow from "./IncidentStatsRow";
import ReportIncidentForm from "./ReportIncidentForm";
import { INCIDENT_LIST_LIMIT, INCIDENT_TABS } from "./incidentConstants";

const EMPTY_COUNTS: IIncidentCounts = {
  all: 0,
  pending: 0,
  in_progress: 0,
  completed: 0,
};

interface IncidentsTabProps {
  initialIncidentId?: number;
  initialReporting?: boolean;
}

const IncidentsTab = ({
  initialIncidentId,
  initialReporting = false,
}: IncidentsTabProps) => {
  const [tab, setTab] = useState<TIncidentTab>("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState(initialIncidentId);
  const [isReporting, setIsReporting] = useState(initialReporting);

  const { data, isFetching } = useGetIncidentsQuery(
    {
      page: currentPage,
      per_page: INCIDENT_LIST_LIMIT,
      status: tab !== "all" ? tab : undefined,
      search: search.length > 0 ? search : undefined,
    },
    {
      refetchOnMountOrArgChange: true,
      skip: isReporting || selectedId !== undefined,
    }
  );

  if (isReporting) {
    return (
      <ReportIncidentForm
        onBack={() => setIsReporting(false)}
        onSubmitted={(incidentId) => {
          setIsReporting(false);
          setSelectedId(incidentId);
        }}
      />
    );
  }

  if (selectedId !== undefined) {
    return (
      <IncidentDetailView
        incidentId={selectedId}
        onBack={() => setSelectedId(undefined)}
      />
    );
  }

  const reports = data?.data?.reports;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-black">
            Incident Reports
          </h2>
          <p className="mt-0.5 text-sm text-black">
            Report suspicious activity, security threats, accidents, or community
            concerns.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setIsReporting(true)}
          className="h-10 shrink-0 self-start rounded-md bg-[#e7000b] px-4 text-sm font-semibold text-white hover:bg-[#c10007]"
        >
          <Plus className="size-4" />
          Report Issue
        </Button>
      </div>

      <IncidentStatsRow counts={data?.data?.counts ?? EMPTY_COUNTS} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {INCIDENT_TABS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => {
                setTab(item.value);
                setCurrentPage(1);
              }}
              className={cn(
                "cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors",
                tab === item.value
                  ? "bg-[#101828] text-white"
                  : "bg-transparent text-black hover:bg-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <ReuseSearchInput
          className="sm:w-64"
          placeholder="Search incidents..."
          setSearch={setSearch}
          setPage={setCurrentPage}
        />
      </div>

      {isFetching ? (
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      ) : (
        <IncidentList incidents={reports?.data ?? []} onOpen={setSelectedId} />
      )}

      {(reports?.total ?? 0) > INCIDENT_LIST_LIMIT && (
        <ReusablePagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={INCIDENT_LIST_LIMIT}
          total={reports?.total ?? 0}
        />
      )}
    </div>
  );
};

export default IncidentsTab;
