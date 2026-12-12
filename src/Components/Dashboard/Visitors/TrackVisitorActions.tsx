import { useState } from "react";
import { CircleX, QrCode } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { useEndVisitMutation } from "@/redux/features/visitor/visitorApi";
import { IVisitor } from "@/types";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { CLOSED_VISITOR_STATUSES } from "./visitorConstants";

interface TrackVisitorActionsProps {
  visitor: IVisitor;
}

const TrackVisitorActions = ({ visitor }: TrackVisitorActionsProps) => {
  const navigate = useNavigate();
  const [isEndVisitOpen, setIsEndVisitOpen] = useState(false);

  const [endVisit, { isLoading }] = useEndVisitMutation();
  const canEndVisit = !CLOSED_VISITOR_STATUSES.includes(visitor.status);

  const handleEndVisit = async (record: IVisitor) => {
    const res = await tryCatchWrapper(
      endVisit,
      { params: { id: record.id } },
      { toastLoadingMessage: "Ending visit..." }
    );
    if (res?.success) {
      setIsEndVisitOpen(false);
      navigate("/admin/visitors");
    }
  };

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
      <Button
        asChild
        variant="outline"
        className="h-10 rounded-md border-slate-200 bg-white px-4 text-sm font-medium text-black shadow-none hover:bg-slate-50 hover:text-black"
      >
        <Link to={`/admin/visitors/${visitor.id}/pass`}>
          <QrCode className="size-4" />
          <span>View QR Gate Pass</span>
        </Link>
      </Button>

      {canEndVisit && (
        <Button
          type="button"
          disabled={isLoading}
          onClick={() => setIsEndVisitOpen(true)}
          className="h-10 rounded-md bg-red-600 px-5 text-sm font-semibold text-white hover:bg-red-700"
        >
          <CircleX className="size-4" />
          <span>End Visit</span>
        </Button>
      )}

      <ConfirmModal<IVisitor>
        open={isEndVisitOpen}
        onCancel={() => setIsEndVisitOpen(false)}
        currentRecord={visitor}
        onConfirm={handleEndVisit}
        title="End Visit"
        description={`Are you sure you want to end ${visitor.full_name}'s visit? The gate pass will be deactivated.`}
        confirmText="End Visit"
        cancelText="Cancel"
        variant="danger"
        iconPreset="cancel"
        tone="light"
      />
    </div>
  );
};

export default TrackVisitorActions;
