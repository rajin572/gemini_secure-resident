import { ICommunityMeeting, TRsvpChoice } from "@/types";
import { cn } from "@/lib/utils";

const RSVP_OPTIONS: Array<{ value: TRsvpChoice; label: string }> = [
  { value: "IN_PERSON", label: "In Person" },
  { value: "PROXY", label: "Attend by Proxy" },
  { value: "ONLINE", label: "Online" },
  { value: "CANNOT_ATTEND", label: "Cannot Attend" },
];

interface RsvpOptionsProps {
  counts: ICommunityMeeting["rsvpCounts"];
  value: TRsvpChoice;
  onChange: (choice: TRsvpChoice) => void;
}

const RsvpOptions = ({ counts, value, onChange }: RsvpOptionsProps) => {
  return (
    <div
      role="radiogroup"
      aria-label="Your household RSVP"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {RSVP_OPTIONS.map((option) => {
        const isActive = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "cursor-pointer rounded-xl border px-4 py-3 text-left transition-colors",
              isActive
                ? "border-[#155dfc] bg-blue-50/70"
                : "border-slate-200 bg-white hover:bg-slate-50"
            )}
          >
            <p className="text-xs font-medium text-black">{option.label}</p>
            <p className="mt-1 font-mono text-sm font-bold text-black">
              {counts[option.value]}
            </p>
          </button>
        );
      })}
    </div>
  );
};

export default RsvpOptions;
