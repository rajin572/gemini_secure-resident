import dayjs from "dayjs";
import { IVisitor } from "@/types";
import { VISITOR_CATEGORY_LABEL } from "./visitorConstants";

export { getInitials } from "@/utils/getInitials";

export const formatVehicleLabel = (
  visitor: Pick<IVisitor, "vehicleModel" | "licensePlate">
): string => {
  if (visitor.vehicleModel && visitor.licensePlate) {
    return `${visitor.vehicleModel} (${visitor.licensePlate})`;
  }
  return visitor.vehicleModel ?? visitor.licensePlate ?? "No vehicle";
};

export const formatVisitWindow = (startAt: string, endAt: string): string => {
  const start = dayjs(startAt);
  const end = dayjs(endAt);
  const timeRange = `${start.format("h:mm A")} – ${end.format("h:mm A")}`;
  return `${start.format("YYYY-MM-DD")} · ${timeRange}`;
};

export const formatVisitorType = (
  visitor: Pick<IVisitor, "category" | "subCategory">
): string => {
  const label = VISITOR_CATEGORY_LABEL[visitor.category];
  return visitor.subCategory ? `${label} - ${visitor.subCategory}` : label;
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

export const combineDateAndTime = (date: Date, time: Date): string =>
  dayjs(date)
    .hour(time.getHours())
    .minute(time.getMinutes())
    .second(0)
    .millisecond(0)
    .toISOString();
