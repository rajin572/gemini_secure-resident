import { Download, FileText } from "lucide-react";
import { toast } from "sonner";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { ICommunityNoticeItem } from "@/types";
import CommunityBackButton from "../shared/CommunityBackButton";

interface NoticeDetailViewProps {
  notice: ICommunityNoticeItem;
  onBack: () => void;
}

const NoticeDetailView = ({ notice, onBack }: NoticeDetailViewProps) => {
  const metaItems = [
    { label: "Date", value: notice.dateLabel },
    { label: "Time", value: notice.timeLabel },
    { label: "Areas Affected", value: notice.areasAffected },
    { label: "Reason", value: notice.reason },
  ];

  // TODO: wire to the attachment download URL once the endpoint exists.
  const handleDownload = () =>
    toast.info(`Downloading ${notice.attachmentName}...`);

  return (
    <div className="space-y-4">
      <CommunityBackButton label="Back to Official Notices" onClick={onBack} />

      <ReuseCard className="max-w-4xl overflow-hidden">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-5 sm:p-8">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-[#c2410c]">
              Community Notice · {notice.category}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-black">
              {notice.title}
            </h2>
            <p className="mt-2 text-sm text-black">
              Published {notice.publishedLabel} · {notice.authorLabel}
            </p>
          </div>
          {notice.isImportant && (
            <Tag theme="error" className="shrink-0 rounded-md px-3 py-1">
              Important
            </Tag>
          )}
        </div>

        <div className="space-y-5 p-5 text-sm leading-relaxed text-black sm:p-8">
          <p>{notice.greeting}</p>
          {notice.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="whitespace-pre-line">{notice.closing}</p>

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

          {notice.attachmentName && (
            <button
              type="button"
              onClick={handleDownload}
              className="flex w-full max-w-xs cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:bg-slate-50"
            >
              <span className="flex min-w-0 items-center gap-3">
                <FileText className="size-4 shrink-0 text-[#155dfc]" />
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-black">
                    {notice.attachmentName}
                  </span>
                  <span className="block text-xs text-black">
                    {notice.attachmentSize}
                  </span>
                </span>
              </span>
              <Download className="size-4 shrink-0 text-black" />
            </button>
          )}
        </div>
      </ReuseCard>
    </div>
  );
};

export default NoticeDetailView;
