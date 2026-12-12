import { ArrowRight } from "lucide-react";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { INotice } from "@/types";
import { getNoticePublishedLabel } from "./noticeUtils";

interface NoticeCardProps {
  notice: INotice;
  onRead: (noticeId: number) => void;
}

const NoticeCard = ({ notice, onRead }: NoticeCardProps) => {
  return (
    <ReuseCard className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-2 text-xs font-medium">
        <span className="truncate text-[#155dfc]">{notice.notice_type}</span>
        {notice.is_important && (
          <span className="shrink-0 text-[#e7000b]">Important</span>
        )}
      </div>

      <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-black">
        {notice.notice_title}
      </h3>
      <p className="mt-3 mb-5 line-clamp-3 text-xs leading-relaxed text-black">
        {notice.description}
      </p>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs text-black">
        <span>{getNoticePublishedLabel(notice)}</span>
        <button
          type="button"
          onClick={() => onRead(notice.id)}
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
