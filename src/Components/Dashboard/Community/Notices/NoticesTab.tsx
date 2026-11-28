import { useState } from "react";
import { ICommunityNoticeItem } from "@/types";
import NoticeCard from "./NoticeCard";
import NoticeDetailView from "./NoticeDetailView";

interface NoticesTabProps {
  notices: ICommunityNoticeItem[];
  initialNoticeId?: string;
}

const NoticesTab = ({ notices, initialNoticeId }: NoticesTabProps) => {
  const [selectedId, setSelectedId] = useState<string | undefined>(
    initialNoticeId
  );
  const selected = notices.find((notice) => notice._id === selectedId);

  if (selected) {
    return (
      <NoticeDetailView
        notice={selected}
        onBack={() => setSelectedId(undefined)}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {notices.map((notice) => (
        <NoticeCard key={notice._id} notice={notice} onRead={setSelectedId} />
      ))}
    </div>
  );
};

export default NoticesTab;
