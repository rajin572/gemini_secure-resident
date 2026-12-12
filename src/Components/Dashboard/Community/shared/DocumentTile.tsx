import { useState } from "react";
import { Download, Eye, FileText } from "lucide-react";
import { toast } from "sonner";
import AttachmentViewerModal from "@/Components/ui/CustomUi/AttachmentViewer/AttachmentViewerModal";

interface DocumentTileProps {
  name: string;
  meta: string;
  url?: string;
}

const DocumentTile = ({ name, meta, url }: DocumentTileProps) => {
  const [viewerOpen, setViewerOpen] = useState(false);

  // TODO: Meetings documents still have no URL; remove the toast once they do.
  const handleOpen = () =>
    url ? setViewerOpen(true) : toast.info(`Downloading ${name}...`);
  const Icon = url ? Eye : Download;

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <FileText className="size-4 shrink-0 text-[#155dfc]" />
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-black">{name}</p>
          <p className="text-xs text-black">{meta}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={handleOpen}
        aria-label={`${url ? "View" : "Download"} ${name}`}
        className="shrink-0 cursor-pointer p-1 text-black transition-colors hover:text-[#155dfc]"
      >
        <Icon className="size-4" />
      </button>
      {url && (
        <AttachmentViewerModal
          open={viewerOpen}
          onOpenChange={setViewerOpen}
          files={[url]}
        />
      )}
    </div>
  );
};

export default DocumentTile;
