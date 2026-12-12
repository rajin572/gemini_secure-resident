import dayjs from "dayjs";
import { INotice } from "@/types";
import { formatReceiptDateTime, formatTimeRange } from "@/utils/dateFormet";

export const NOTICE_LIST_LIMIT = 9;

export const getNoticePublishedLabel = (notice: INotice) =>
  formatReceiptDateTime(notice.created_at);

export const getNoticeDateLabel = (notice: INotice) =>
  notice.affected_date
    ? dayjs(notice.affected_date).format("dddd, D MMM YYYY")
    : "—";

export const getNoticeTimeLabel = (notice: INotice) =>
  formatTimeRange(notice.affected_start_time, notice.affected_end_time) || "—";

export const getNoticeAreasLabel = ({ location, target_phases }: INotice) =>
  [location, target_phases?.join(", ")].filter(Boolean).join(" · ") || "—";
