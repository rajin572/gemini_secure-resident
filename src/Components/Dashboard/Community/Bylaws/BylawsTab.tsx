import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReusablePagination from "@/Components/ui/CustomUi/ReusablePagination";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import AttachmentViewerModal from "@/Components/ui/CustomUi/AttachmentViewer/AttachmentViewerModal";
import { getAttachmentName } from "@/Components/ui/CustomUi/AttachmentViewer/attachmentUtils";
import useCommunityId from "@/hooks/useCommunityId";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import { useGetDocumentLibraryQuery } from "@/redux/features/documentLibrary/documentLibraryApi";
import { formatDayMonthYear } from "@/utils/dateFormet";
import { BYLAW_LIST_LIMIT } from "./bylawConstants";

const getFileType = (url: string) =>
  getAttachmentName(url).split(".").pop()?.toUpperCase() ?? "FILE";

const BylawsTab = () => {
  const communityId = useCommunityId();
  const { data: meData } = useGetMeQuery();
  const [currentPage, setCurrentPage] = useState(1);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const { data, isFetching } = useGetDocumentLibraryQuery(
    { community_id: communityId ?? 0, page: currentPage, per_page: BYLAW_LIST_LIMIT },
    { skip: !communityId, refetchOnMountOrArgChange: true }
  );

  const documents = data?.data?.data ?? [];
  const total = data?.data?.total ?? 0;
  const communityName = meData?.data?.resident?.community?.name;

  return (
    <div className="max-w-4xl space-y-4">
      <ReuseCard className="overflow-hidden">
        <div className="border-b border-slate-200 p-5 sm:px-6">
          <h2 className="text-xl font-semibold tracking-tight text-black">
            Official Estate Bylaws &amp; Documents
          </h2>
          <p className="mt-1 text-sm text-black">
            {total} official document{total === 1 ? "" : "s"} published
            {communityName ? ` for ${communityName}` : ""}.
          </p>
        </div>

        {isFetching ? (
          <div className="flex justify-center py-16">
            <SpinLoader />
          </div>
        ) : documents.length === 0 ? (
          <div className="py-10 text-center text-sm text-secondbase-color">
            No documents published yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {documents.map((doc, index) => (
              <div
                key={doc.id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#155dfc]">
                    <FileText className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-sm font-semibold text-black">
                      {doc.document_title}
                    </p>
                    <p className="text-xs text-black">
                      {getFileType(doc.attachment)} · Published{" "}
                      {formatDayMonthYear(doc.created_at)}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 pl-13 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => setViewerIndex(index)}
                    className="cursor-pointer text-xs font-semibold text-black hover:text-[#155dfc]"
                  >
                    Preview
                  </button>
                  <Button
                    asChild
                    className="h-8 rounded-md bg-[#155dfc] px-3 text-xs font-semibold text-white hover:bg-[#0f4fe0]"
                  >
                    <a
                      href={doc.attachment}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={getAttachmentName(doc.attachment)}
                    >
                      <Download className="size-3.5" />
                      Download
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </ReuseCard>

      {total > BYLAW_LIST_LIMIT && (
        <ReusablePagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={BYLAW_LIST_LIMIT}
          total={total}
        />
      )}

      <AttachmentViewerModal
        open={viewerIndex !== null}
        onOpenChange={(open) => !open && setViewerIndex(null)}
        files={documents.map((doc) => doc.attachment)}
        initialIndex={viewerIndex ?? 0}
      />
    </div>
  );
};

export default BylawsTab;
