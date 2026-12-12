import dayjs from "dayjs";
import { IVisitor } from "@/types";
import { VISITOR_CATEGORY_LABEL, VISITOR_STATUS_META } from "./visitorConstants";

export { getInitials } from "@/utils/getInitials";

export const formatVehicleLabel = (
  visitor: Pick<IVisitor, "vehicle_license_plate">
): string => visitor.vehicle_license_plate || "No vehicle";

export const formatVisitorCategory = (visitor: Pick<IVisitor, "category">) =>
  VISITOR_CATEGORY_LABEL[visitor.category] ?? visitor.category;

export const getVisitorStatusMeta = (status: IVisitor["status"]) =>
  VISITOR_STATUS_META[status] ?? {
    label: status,
    className: "bg-slate-500 text-white",
  };

// Uses the date/time fields as entered: starts_at/expires_at are UTC-shifted by the backend.
export const formatVisitWindow = (
  visitor: Pick<IVisitor, "visit_date" | "visit_time" | "end_date" | "end_time">
): string => {
  const start = dayjs(`${visitor.visit_date}T${visitor.visit_time}`);
  const end = dayjs(`${visitor.end_date}T${visitor.end_time}`);
  const startLabel = `${start.format("YYYY-MM-DD")} · ${start.format("h:mm A")}`;
  const endLabel = start.isSame(end, "day")
    ? end.format("h:mm A")
    : `${end.format("YYYY-MM-DD")} · ${end.format("h:mm A")}`;
  return `${startLabel} – ${endLabel}`;
};

export const formatCheckpointTime = (value: string): string => {
  const date = dayjs(value);
  return date.isSame(dayjs(), "day")
    ? date.format("hh:mm A")
    : date.format("MMM D, hh:mm A");
};

export const getDefaultVisitWindow = () => {
  const start = dayjs().add(1, "hour").startOf("hour");
  return {
    visitDate: start.toDate(),
    visitTime: start.toDate(),
    endDate: start.add(4, "hour").toDate(),
    endTime: start.add(4, "hour").toDate(),
  };
};
