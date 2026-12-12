import { IMeeting, TMeetingAttendance } from "@/types";
import { cn } from "@/lib/utils";
import { ATTENDANCE_OPTIONS } from "./meetingUtils";

interface RsvpOptionsProps {
  meeting: IMeeting;
  value?: TMeetingAttendance;
  disabled?: boolean;
  onChange: (choice: TMeetingAttendance) => void;
}

const RsvpOptions = ({ meeting, value, disabled, onChange }: RsvpOptionsProps) => {
  return (
    <div
      role="radiogroup"
      aria-label="Your household RSVP"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {ATTENDANCE_OPTIONS.map((option) => {
        const isActive = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={cn(
              "cursor-pointer rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-60",
              isActive
                ? "border-[#155dfc] bg-blue-50/70"
                : "border-slate-200 bg-white hover:bg-slate-50"
            )}
          >
            <p className="text-xs font-medium text-black">{option.label}</p>
            <p className="mt-1 font-mono text-sm font-bold text-black">
              {meeting[option.countKey] ?? 0}
            </p>
          </button>
        );
      })}
    </div>
  );
};

export default RsvpOptions;
