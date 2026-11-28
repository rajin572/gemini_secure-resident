import { Download, FileText } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { ICommunityBylawDoc } from "@/types";

interface BylawsTabProps {
  bylaws: ICommunityBylawDoc[];
}

const BylawsTab = ({ bylaws }: BylawsTabProps) => {
  // TODO: wire to the document preview/download URLs once the endpoint exists.
  const handlePreview = (name: string) => toast.info(`Opening ${name}...`);
  const handleDownload = (name: string) => toast.info(`Downloading ${name}...`);

  return (
    <ReuseCard className="max-w-4xl overflow-hidden">
      <div className="border-b border-slate-200 p-5 sm:px-6">
        <h2 className="text-xl font-semibold tracking-tight text-black">
          Official Estate Bylaws &amp; Documents
        </h2>
        <p className="mt-1 text-sm text-black">
          {bylaws.length} official documents published for Phoenix Park Village 1.
        </p>
      </div>

      <div className="divide-y divide-slate-200">
        {bylaws.map((doc) => (
          <div
            key={doc._id}
            className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          >
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#155dfc]">
                <FileText className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-black">
                  {doc.fileName}
                </p>
                <p className="text-xs text-black">
                  {doc.category} · {doc.fileSize}
                </p>
                <p className="mt-1.5 text-xs text-black">{doc.description}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-4 pl-13 sm:pl-0">
              <button
                type="button"
                onClick={() => handlePreview(doc.fileName)}
                className="cursor-pointer text-xs font-semibold text-black hover:text-[#155dfc]"
              >
                Preview
              </button>
              <Button
                type="button"
                onClick={() => handleDownload(doc.fileName)}
                className="h-8 rounded-md bg-[#155dfc] px-3 text-xs font-semibold text-white hover:bg-[#0f4fe0]"
              >
                <Download className="size-3.5" />
                Download
              </Button>
            </div>
          </div>
        ))}
      </div>
    </ReuseCard>
  );
};

export default BylawsTab;
