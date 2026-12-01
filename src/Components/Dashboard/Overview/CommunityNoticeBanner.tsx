import { useState } from "react";
import { ChevronRight, Megaphone } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { IHomeNotice } from "@/types";

interface CommunityNoticeBannerProps {
  notice: IHomeNotice;
}

const CommunityNoticeBanner = ({ notice }: CommunityNoticeBannerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full rounded-2xl border border-amber-100 bg-[#fcf4e1] hover:bg-[#faedcd] px-4 sm:px-6 py-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#fbebc8] text-[#f0a30a]">
            <Megaphone className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-black">
              Community Notices
            </p>
            <p className="text-base sm:text-lg font-bold text-black truncate">
              {notice.title}
            </p>
            <p className="text-sm text-black">{notice.summary}</p>
          </div>
        </div>

        <ChevronRight className="size-4 text-black shrink-0" />
      </button>

      <ReusableModal
        open={isOpen}
        onOpenChange={setIsOpen}
        maxWidth="sm:max-w-[520px]"
        className="bg-white text-black border-slate-200 rounded-2xl p-6"
        title={notice.title}
        description={`Posted by ${notice.postedBy} · ${notice.postedAt}`}
        showCloseButton
        closeButtonText="Close"
      >
        <div className="space-y-3">
          <Tag theme="warning">Community Notice</Tag>
          <p className="text-sm leading-relaxed text-black">
            {notice.fullMessage}
          </p>
        </div>
      </ReusableModal>
    </>
  );
};

export default CommunityNoticeBanner;
