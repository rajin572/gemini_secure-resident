import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Download, FileText } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { cn } from "@/lib/utils";
import { getAttachmentKind, getAttachmentName } from "./attachmentUtils";

interface AttachmentViewerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  files: string[];
  initialIndex?: number;
}

const navButtonClass =
  "absolute top-1/2 size-9 -translate-y-1/2 rounded-full border-slate-200 bg-white/90 text-black shadow-sm hover:bg-white hover:text-black";

const AttachmentViewerModal = ({
  open,
  onOpenChange,
  files,
  initialIndex = 0,
}: AttachmentViewerModalProps) => {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (open) setIndex(initialIndex);
  }, [open, initialIndex]);

  const url = files[index];
  if (!url) return null;

  const kind = getAttachmentKind(url);
  const name = getAttachmentName(url);
  const hasMany = files.length > 1;
  const go = (step: number) =>
    setIndex((current) => (current + step + files.length) % files.length);

  return (
    <ReusableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-3xl"
      className="rounded-2xl border-slate-200 bg-white p-5 text-black sm:p-6"
      closeButtonClassName="text-black"
      titleClassName="pr-8 text-base font-semibold text-black sm:text-lg lg:text-lg"
      title={hasMany ? `Attachment ${index + 1} of ${files.length}` : "Attachment"}
      description={<span className="break-all text-slate-500">{name}</span>}
      bodyClassName="px-0"
      footer={
        <Button
          asChild
          variant="outline"
          className="h-10 border-slate-200 bg-white text-black shadow-none hover:bg-slate-50 hover:text-black"
        >
          <a href={url} target="_blank" rel="noopener noreferrer" download={name}>
            <Download className="size-4" />
            Download
          </a>
        </Button>
      }
    >
      <div className="relative flex min-h-[40vh] items-center justify-center overflow-hidden rounded-xl bg-slate-100">
        {kind === "image" && (
          <img src={url} alt={name} className="max-h-[60vh] w-full object-contain" />
        )}
        {kind === "video" && (
          <video
            key={url}
            src={url}
            controls
            className="max-h-[60vh] w-full bg-black"
          />
        )}
        {kind === "pdf" && (
          <iframe src={url} title={name} className="h-[60vh] w-full bg-white" />
        )}
        {kind === "file" && (
          <div className="flex flex-col items-center gap-2 p-10 text-center">
            <FileText className="size-10 text-[#155dfc]" />
            <p className="text-sm text-black">
              This file type can't be previewed. Use Download to open it.
            </p>
          </div>
        )}

        {hasMany && (
          <>
            <Button
              type="button"
              size="icon"
              variant="outline"
              aria-label="Previous attachment"
              onClick={() => go(-1)}
              className={cn(navButtonClass, "left-3")}
            >
              <ChevronLeft className="size-5" />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="outline"
              aria-label="Next attachment"
              onClick={() => go(1)}
              className={cn(navButtonClass, "right-3")}
            >
              <ChevronRight className="size-5" />
            </Button>
          </>
        )}
      </div>
    </ReusableModal>
  );
};

export default AttachmentViewerModal;
