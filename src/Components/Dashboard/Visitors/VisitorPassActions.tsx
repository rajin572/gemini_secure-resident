import { useState } from "react";
import { Download, Share2, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { useCancelAccessPassMutation } from "@/redux/features/visitor/visitorApi";
import { IVisitor } from "@/types";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { CLOSED_VISITOR_STATUSES } from "./visitorConstants";

interface VisitorPassActionsProps {
  visitor: IVisitor;
}

const VisitorPassActions = ({ visitor }: VisitorPassActionsProps) => {
  const navigate = useNavigate();
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  const [cancelAccessPass, { isLoading }] = useCancelAccessPassMutation();
  const canCancel = !CLOSED_VISITOR_STATUSES.includes(visitor.status);

  const handleCancelPass = async (record: IVisitor) => {
    const res = await tryCatchWrapper(
      cancelAccessPass,
      { params: { id: record.id } },
      { toastLoadingMessage: "Cancelling access pass..." }
    );
    if (res?.success) {
      setIsCancelOpen(false);
      navigate("/admin/visitors");
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          className="h-10 rounded-md bg-[#155dfc] px-4 text-sm font-semibold text-white hover:bg-[#0f4fe0]"
        >
          <Download className="size-4" />
          <span>Save Image</span>
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-10 rounded-md border-slate-200 bg-white px-4 text-sm font-medium text-black shadow-none hover:bg-slate-50 hover:text-black"
        >
          <Share2 className="size-4" />
          <span>Share QR Code</span>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-10 rounded-md border-slate-200 bg-white px-4 text-sm font-medium text-black shadow-none hover:bg-slate-50 hover:text-black"
        >
          <Link to={`/admin/visitors/${visitor.id}/track`}>Track Visitor</Link>
        </Button>
      </div>

      {canCancel && (
        <Button
          type="button"
          variant="outline"
          disabled={isLoading}
          onClick={() => setIsCancelOpen(true)}
          className="h-10 rounded-md border-red-200 bg-white px-4 text-sm font-medium text-red-600 shadow-none hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="size-4" />
          <span>Cancel Access Pass</span>
        </Button>
      )}

      <ConfirmModal<IVisitor>
        open={isCancelOpen}
        onCancel={() => setIsCancelOpen(false)}
        currentRecord={visitor}
        onConfirm={handleCancelPass}
        title="Cancel Access Pass"
        description="Are you sure you want to cancel this pass? The QR code will no longer be accepted at the gate."
        confirmText="Cancel Pass"
        cancelText="Keep Pass"
        variant="danger"
        iconPreset="delete"
        tone="light"
      />
    </div>
  );
};

export default VisitorPassActions;
