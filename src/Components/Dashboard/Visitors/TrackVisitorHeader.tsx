import { IVisitorTracking } from "@/types";
import VisitorStatusTag from "./VisitorStatusTag";

interface TrackVisitorHeaderProps {
  tracking: IVisitorTracking;
}

const TrackVisitorHeader = ({ tracking }: TrackVisitorHeaderProps) => {
  const { visitor, communityName } = tracking;
  const categoryLabel =
    visitor.category.charAt(0) + visitor.category.slice(1).toLowerCase();

  return (
    <div className="flex flex-col gap-3 bg-[#082554] px-5 py-5 text-white min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between sm:px-6">
      <div className="min-w-0">
        <p className="text-sm font-medium text-emerald-300">{communityName}</p>
        <h2 className="mt-1 text-2xl font-semibold leading-tight">
          {visitor.fullName}
        </h2>
        <p className="mt-1 break-words font-mono text-sm text-white/90">
          {`Pass: #${visitor.passId} · ${categoryLabel}`}
          {visitor.licensePlate && ` · ${visitor.licensePlate}`}
        </p>
      </div>
      <VisitorStatusTag status={visitor.status} className="shrink-0 self-start" />
    </div>
  );
};

export default TrackVisitorHeader;
