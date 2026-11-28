import { CircleCheck } from "lucide-react";
import { IVisitorTimelineEvent } from "@/types";

interface VisitorTimelineProps {
  events: IVisitorTimelineEvent[];
}

const VisitorTimeline = ({ events }: VisitorTimelineProps) => {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
        Gate Entry &amp; Checkpoint Timeline
      </h3>

      <ol className="mt-5">
        {events.map((event, index) => {
          const isLast = index === events.length - 1;
          return (
            <li key={event._id} className="relative flex gap-4 pb-6 last:pb-0">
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
                  <p className="text-sm font-medium text-black">
                    {event.title}
                  </p>
                  <p className="mt-0.5 text-sm text-black">
                    {event.description}
                  </p>
                </div>
                <span className="shrink-0 text-sm text-black">
                  {event.timeLabel}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default VisitorTimeline;
