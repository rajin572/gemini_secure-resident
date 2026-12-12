import { CircleCheck } from "lucide-react";
import { IVisitorDetails } from "@/types";
import { formatCheckpointTime } from "./visitorUtils";

interface VisitorTimelineProps {
  visitor: IVisitorDetails;
}

interface ITimelineRow {
  key: string;
  title: string;
  subtitle: string | null;
  timeLabel: string;
}

const VisitorTimeline = ({ visitor }: VisitorTimelineProps) => {
  const rows: ITimelineRow[] = (visitor.checkpoints ?? []).map((checkpoint) => ({
    key: String(checkpoint.id),
    title: checkpoint.title,
    subtitle: checkpoint.subtitle?.trim() || checkpoint.location_name,
    timeLabel: formatCheckpointTime(checkpoint.occurred_at),
  }));

  if (visitor.status === "on_site") {
    rows.push({
      key: "on-premises",
      title: "Currently on Premises",
      subtitle: visitor.current_location,
      timeLabel: "Active",
    });
  }

  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
        Gate Entry &amp; Checkpoint Timeline
      </h3>

      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">No checkpoints yet.</p>
      ) : (
        <ol className="mt-5">
          {rows.map((row, index) => {
            const isLast = index === rows.length - 1;
            return (
              <li key={row.key} className="relative flex gap-4 pb-6 last:pb-0">
                {!isLast && (
                  <span
                    aria-hidden
                    className="absolute top-9 bottom-1 left-3.5 w-px bg-slate-200"
                  />
                )}
                <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-[#155dfc] text-white">
                  <CircleCheck className="size-4" />
                </span>
                <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-black">{row.title}</p>
                    {row.subtitle && (
                      <p className="mt-0.5 text-sm text-black">{row.subtitle}</p>
                    )}
                  </div>
                  <span className="shrink-0 text-sm text-black">
                    {row.timeLabel}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
};

export default VisitorTimeline;
