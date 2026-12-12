import { ReactNode } from "react";
import { IVisitor } from "@/types";
import {
  formatVehicleLabel,
  formatVisitorCategory,
  formatVisitWindow,
} from "./visitorUtils";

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
        {visitor.full_name}
      </PassField>

      <div className="grid grid-cols-2 gap-4">
        <PassField label="Visitor Type">
          {formatVisitorCategory(visitor)}
        </PassField>
        <PassField label="Pass ID">{visitor.pass_number}</PassField>
      </div>

      <PassField label="Vehicle">{formatVehicleLabel(visitor)}</PassField>
      <PassField label="Date & Time">
        {formatVisitWindow(visitor)}
      </PassField>
      {visitor.notes_for_guard && (
        <PassField label="Purpose">{visitor.notes_for_guard}</PassField>
      )}
    </dl>
  );
};

export default VisitorPassDetails;
