import { CircleCheck } from "lucide-react";
import { IMaintenanceTimelineEvent } from "@/types";
import { formatTimelineTime } from "./maintenanceUtils";

interface TicketTimelineProps {
  events: IMaintenanceTimelineEvent[];
}

const TicketTimeline = ({ events }: TicketTimelineProps) => {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
        Resolution Progress Timeline
      </h3>

      <ol className="mt-4">
        {events.map((event, index) => {
          const isLast = index === events.length - 1;
          return (
            <li key={event._id} className="relative flex gap-3 pb-5 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden
                  className="absolute top-8 bottom-1 left-3.5 w-px bg-slate-200"
                />
              )}
              <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <CircleCheck className="size-4" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1 min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between min-[480px]:gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-black">
                    {event.title}
                  </p>
                  <p className="mt-0.5 text-xs text-black">
                    {event.description}
                  </p>
                  <p className="text-[11px] text-black">By: {event.actor}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-black">
                  {formatTimelineTime(event.occurredAt)}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default TicketTimeline;
