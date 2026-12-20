import { useState } from "react";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import useCommunityId from "@/hooks/useCommunityId";
import { useGetNoticesQuery } from "@/redux/features/notice/noticeApi";
import NoticeCard from "./NoticeCard";
import NoticeDetailView from "./NoticeDetailView";
import { NOTICE_LIST_LIMIT } from "./noticeUtils";

interface NoticesTabProps {
  initialNoticeId?: number;
}

const NoticesTab = ({ initialNoticeId }: NoticesTabProps) => {
  const [selectedId, setSelectedId] = useState<number | undefined>(
    initialNoticeId
  );
  const [currentPage, setCurrentPage] = useState(1);
  const communityId = useCommunityId();

  const { data, isFetching } = useGetNoticesQuery(
    {
      community_id: communityId ?? 0,
      page: currentPage,
      per_page: NOTICE_LIST_LIMIT,
    },
    {
      refetchOnMountOrArgChange: true,
      skip: !communityId || selectedId !== undefined,
    }
  );

  if (selectedId !== undefined) {
    return (
      <NoticeDetailView
        noticeId={selectedId}
        onBack={() => setSelectedId(undefined)}
      />
    );
  }

  if (isFetching) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  const notices = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;

  if (notices.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-secondbase-color">
        No notices found.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {notices.map((notice) => (
          <NoticeCard key={notice.id} notice={notice} onRead={setSelectedId} />
        ))}
      </div>
      {total > NOTICE_LIST_LIMIT && (
        <ReusablePagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={NOTICE_LIST_LIMIT}
          total={total}
        />
      )}
    </div>
  );
};

export default NoticesTab;
