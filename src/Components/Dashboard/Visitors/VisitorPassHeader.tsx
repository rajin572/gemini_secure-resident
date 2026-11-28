import { VisitorStatus } from "@/types";
import VisitorStatusTag from "./VisitorStatusTag";

interface VisitorPassHeaderProps {
  status: VisitorStatus;
}

const VisitorPassHeader = ({ status }: VisitorPassHeaderProps) => {
  return (
    <div className="flex flex-col gap-3 bg-[#082554] px-5 py-5 text-white min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between sm:px-6">
      <div>
        <h2 className="text-xl font-semibold leading-tight">Visitor Pass</h2>
        <p className="mt-1 text-sm text-white/90">
          Share this pass with your visitor. They must present this QR code at
          the gate for entry.
        </p>
      </div>
      <VisitorStatusTag status={status} className="shrink-0 self-start" />
    </div>
  );
};

export default VisitorPassHeader;
