import { cn } from "@/lib/utils";

const SHIELD_PATH =
  "M32 10 L50 17 V30 C50 41.5 42.5 50.5 32 54 C21.5 50.5 14 41.5 14 30 V17 Z";

interface SpinLoaderProps {
  label?: string;
  className?: string;
}

const SpinLoader = ({ label = "Loading", className }: SpinLoaderProps) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-2",
        className
      )}
    >
      <svg viewBox="0 0 64 64" className="size-16 sm:size-20" aria-hidden>
        <circle
          cx="32"
          cy="32"
          r="22"
          fill="none"
          stroke="#2061ef"
          strokeWidth="1.5"
          className="gs-loader-ping"
        />
        <circle
          cx="32"
          cy="32"
          r="22"
          fill="none"
          stroke="#2061ef"
          strokeWidth="1.5"
          className="gs-loader-ping gs-loader-ping-delay"
        />
        <path d={SHIELD_PATH} fill="#2061ef" fillOpacity="0.08" />
        <path
          d={SHIELD_PATH}
          pathLength={100}
          fill="none"
          stroke="#06204a"
          strokeWidth="3"
          strokeLinejoin="round"
          className="gs-loader-shield"
        />
        <path
          d="M24.5 31.5 L29.5 36.5 L40 25.5"
          pathLength={100}
          fill="none"
          stroke="#2061ef"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="gs-loader-check"
        />
      </svg>
      {label && (
        <p className="flex items-center text-xs sm:text-sm font-medium text-slate-500">
          {label}
          <span aria-hidden className="ml-0.5 flex">
            <span className="gs-loader-dot">.</span>
            <span className="gs-loader-dot [animation-delay:0.2s]">.</span>
            <span className="gs-loader-dot [animation-delay:0.4s]">.</span>
          </span>
        </p>
      )}
    </div>
  );
};

export default SpinLoader;
