import { useState } from "react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import { useGetElectionsQuery } from "@/redux/features/election/electionApi";
import ElectionCard from "./ElectionCard";
import { ELECTION_LIST_LIMIT } from "./electionUtils";

interface ElectionListViewProps {
  onOpen: (electionId: number) => void;
}

const ElectionListView = ({ onOpen }: ElectionListViewProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isFetching } = useGetElectionsQuery(
    { page: currentPage, per_page: ELECTION_LIST_LIMIT },
    { refetchOnMountOrArgChange: true }
  );

  if (isFetching) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  const elections = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;

  if (elections.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-secondbase-color">
        No elections found.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {elections.map((election) => (
          <ElectionCard key={election.id} election={election} onOpen={onOpen} />
        ))}
      </div>
      {total > ELECTION_LIST_LIMIT && (
        <ReusablePagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={ELECTION_LIST_LIMIT}
          total={total}
        />
      )}
    </div>
  );
};

export default ElectionListView;
