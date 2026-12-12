import { useState } from "react";
import { Eye, FileText } from "lucide-react";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import AttachmentViewerModal from "@/Components/ui/CustomUi/AttachmentViewer/AttachmentViewerModal";
import { getAttachmentName } from "@/Components/ui/CustomUi/AttachmentViewer/attachmentUtils";
import { useGetNoticeDetailsQuery } from "@/redux/features/notice/noticeApi";
import CommunityBackButton from "../shared/CommunityBackButton";
import {
  getNoticeAreasLabel,
  getNoticeDateLabel,
  getNoticePublishedLabel,
  getNoticeTimeLabel,
} from "./noticeUtils";

interface NoticeDetailViewProps {
  noticeId: number;
  onBack: () => void;
}

const NoticeDetailView = ({ noticeId, onBack }: NoticeDetailViewProps) => {
  const [viewerOpen, setViewerOpen] = useState(false);
  const { data, isFetching } = useGetNoticeDetailsQuery(noticeId, {
    refetchOnMountOrArgChange: true,
  });
  const notice = data?.data;

  const backButton = (
    <CommunityBackButton label="Back to Official Notices" onClick={onBack} />
  );

  if (isFetching) {
    return (
      <div className="space-y-4">
        {backButton}
        <div className="flex justify-center py-20">
          <SpinLoader />
        </div>
      </div>
    );
  }

  if (!notice) {
    return (
      <div className="space-y-4">
        {backButton}
        <div className="py-10 text-center text-sm text-secondbase-color">
          Notice not found.
        </div>
      </div>
    );
  }

  const metaItems = [
    { label: "Date", value: getNoticeDateLabel(notice) },
    { label: "Time", value: getNoticeTimeLabel(notice) },
    { label: "Areas Affected", value: getNoticeAreasLabel(notice) },
    { label: "Reason", value: notice.reason || "—" },
  ];

  return (
    <div className="space-y-4">
      {backButton}

      <ReuseCard className="max-w-4xl overflow-hidden">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-5 sm:p-8">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-[#c2410c]">
              Community Notice · {notice.notice_type}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-black">
              {notice.notice_title}
            </h2>
            <p className="mt-2 text-sm text-black">
              Published {getNoticePublishedLabel(notice)}
            </p>
          </div>
          {notice.is_important && (
            <Tag theme="error" className="shrink-0 rounded-md px-3 py-1">
              Important
            </Tag>
          )}
        </div>

        <div className="space-y-5 p-5 text-sm leading-relaxed text-black sm:p-8">
          <p className="whitespace-pre-line">{notice.description}</p>

          <dl className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            {metaItems.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-black">{item.label}</dt>
                <dd className="mt-0.5 text-xs font-semibold text-black">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {notice.attachment && (
            <>
              <button
                type="button"
                onClick={() => setViewerOpen(true)}
                className="flex w-full max-w-xs cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:bg-slate-50"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <FileText className="size-4 shrink-0 text-[#155dfc]" />
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-black">
                      {getAttachmentName(notice.attachment)}
                    </span>
                    <span className="block text-xs text-black">
                      Click to view
                    </span>
                  </span>
                </span>
                <Eye className="size-4 shrink-0 text-black" />
              </button>
              <AttachmentViewerModal
                open={viewerOpen}
                onOpenChange={setViewerOpen}
                files={[notice.attachment]}
              />
            </>
          )}
        </div>
      </ReuseCard>
    </div>
  );
};

export default NoticeDetailView;
