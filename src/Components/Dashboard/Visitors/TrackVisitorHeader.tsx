import { IVisitorDetails } from "@/types";
import VisitorStatusTag from "./VisitorStatusTag";
import { formatVisitorCategory } from "./visitorUtils";

interface TrackVisitorHeaderProps {
  visitor: IVisitorDetails;
}

const TrackVisitorHeader = ({ visitor }: TrackVisitorHeaderProps) => {
  const passLine = [
    `Pass: ${visitor.pass_number}`,
    formatVisitorCategory(visitor),
    visitor.vehicle_license_plate,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="flex flex-col gap-3 bg-[#082554] px-5 py-5 text-white min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between sm:px-6">
      <div className="min-w-0">
        {visitor.community?.name && (
          <p className="text-sm font-medium text-emerald-300">
            {visitor.community.name}
          </p>
        )}
        <h2 className="mt-1 text-2xl font-semibold leading-tight">
          {visitor.full_name}
        </h2>
        <p className="mt-1 wrap-break-word font-mono text-sm text-white/90">
          {passLine}
        </p>
      </div>
      <VisitorStatusTag status={visitor.status} className="shrink-0 self-start" />
    </div>
  );
};

export default TrackVisitorHeader;
