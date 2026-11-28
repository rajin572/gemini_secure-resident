import { ArrowRight } from "lucide-react";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { ICommunityNoticeItem } from "@/types";

interface NoticeCardProps {
  notice: ICommunityNoticeItem;
  onRead: (noticeId: string) => void;
}

const NoticeCard = ({ notice, onRead }: NoticeCardProps) => {
  return (
    <ReuseCard className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-2 text-xs font-medium">
        <span className="text-[#155dfc]">{notice.category}</span>
        {notice.isImportant && (
          <span className="text-[#e7000b]">Important</span>
        )}
      </div>

      <h3 className="mt-2 text-lg font-semibold leading-snug text-black">
        {notice.title}
      </h3>
      <p className="mt-3 pb-5 text-xs leading-relaxed text-black">
        {notice.summary}
      </p>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs text-black">
        <span>{notice.publishedLabel}</span>
        <button
          type="button"
          onClick={() => onRead(notice._id)}
          className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#155dfc] hover:text-[#0f4fe0]"
        >
          <span>Read Notice</span>
          <ArrowRight className="size-3" />
        </button>
      </div>
    </ReuseCard>
  );
};

export default NoticeCard;
