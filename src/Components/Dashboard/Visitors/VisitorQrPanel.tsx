import { QRCodeSVG } from "qrcode.react";
import { IVisitor } from "@/types";

interface VisitorQrPanelProps {
  visitor: IVisitor;
}

const VisitorQrPanel = ({ visitor }: VisitorQrPanelProps) => {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 px-6 py-7">
      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <QRCodeSVG
          value={visitor.qrPayload}
          size={160}
          level="M"
          fgColor="#082554"
          bgColor="#ffffff"
          title={`Gate pass QR code for ${visitor.fullName}`}
        />
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-wide text-black">
        Gate Passcode
      </p>
      <p className="mt-1 font-mono text-3xl font-medium tracking-[0.3em] text-black">
        {visitor.gatePasscode}
      </p>
    </div>
  );
};

export default VisitorQrPanel;
