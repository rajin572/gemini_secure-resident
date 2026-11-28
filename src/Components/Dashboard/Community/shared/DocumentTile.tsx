import { Download, FileText } from "lucide-react";
import { toast } from "sonner";

interface DocumentTileProps {
  name: string;
  meta: string;
}

const DocumentTile = ({ name, meta }: DocumentTileProps) => {
  // TODO: wire to the document download URL once the endpoint exists.
  const handleDownload = () => toast.info(`Downloading ${name}...`);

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
        onClick={handleDownload}
        aria-label={`Download ${name}`}
        className="shrink-0 cursor-pointer p-1 text-black transition-colors hover:text-[#155dfc]"
      >
        <Download className="size-4" />
      </button>
    </div>
  );
};

export default DocumentTile;
