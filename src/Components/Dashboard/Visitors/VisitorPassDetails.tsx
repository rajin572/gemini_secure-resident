import { ReactNode } from "react";
import { IVisitor } from "@/types";
import { VISITOR_CATEGORY_LABEL } from "./visitorConstants";
import { formatVehicleLabel, formatVisitWindow } from "./visitorUtils";

interface PassFieldProps {
  label: string;
  children: ReactNode;
  valueClassName?: string;
}

const PassField = ({ label, children, valueClassName }: PassFieldProps) => (
  <div>
    <dt className="text-sm text-black">{label}</dt>
    <dd className={valueClassName ?? "text-sm font-semibold text-black"}>
      {children}
    </dd>
  </div>
);

interface VisitorPassDetailsProps {
  visitor: IVisitor;
}

const VisitorPassDetails = ({ visitor }: VisitorPassDetailsProps) => {
  return (
    <dl className="space-y-4 self-center">
      <PassField
        label="Visitor Name"
        valueClassName="text-lg font-semibold text-black"
      >
        {visitor.fullName}
      </PassField>

      <div className="grid grid-cols-2 gap-4">
        <PassField label="Visitor Type">
          {VISITOR_CATEGORY_LABEL[visitor.category]}
        </PassField>
        <PassField label="Pass ID">#{visitor.passId}</PassField>
      </div>

      <PassField label="Vehicle">{formatVehicleLabel(visitor)}</PassField>
      <PassField label="Date & Time">
        {formatVisitWindow(visitor.startAt, visitor.endAt)}
      </PassField>
      <PassField label="Purpose">{visitor.purpose}</PassField>
    </dl>
  );
};

export default VisitorPassDetails;
