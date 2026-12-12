import { useState } from "react";
import { FileText, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import AttachmentViewerModal from "./AttachmentViewerModal";
import { getAttachmentKind, getAttachmentName } from "./attachmentUtils";

interface AttachmentThumbnailsProps {
  files: string[];
  className?: string;
  thumbClassName?: string;
}

const AttachmentThumbnails = ({
  files,
  className,
  thumbClassName,
}: AttachmentThumbnailsProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (files.length === 0) return null;

  return (
    <>
      <div className={cn("flex flex-wrap gap-3", className)}>
        {files.map((url, index) => {
          const kind = getAttachmentKind(url);
          const name = getAttachmentName(url);
          return (
            <button
              key={`${url}-${index}`}
              type="button"
              title={name}
              aria-label={`View ${name}`}
              onClick={(event) => {
                event.stopPropagation();
                setOpenIndex(index);
              }}
              className={cn(
                "group relative size-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-slate-200 bg-slate-100 transition hover:ring-2 hover:ring-[#155dfc]/40",
                thumbClassName
              )}
            >
              {kind === "image" ? (
                <img
                  src={url}
                  alt={name}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="flex size-full items-center justify-center text-[#155dfc]">
                  {kind === "video" ? (
                    <Play className="size-6" />
                  ) : (
                    <FileText className="size-6" />
                  )}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <AttachmentViewerModal
        open={openIndex !== null}
        onOpenChange={(open) => !open && setOpenIndex(null)}
        files={files}
        initialIndex={openIndex ?? 0}
      />
    </>
  );
};

export default AttachmentThumbnails;
