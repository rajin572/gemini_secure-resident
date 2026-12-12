import { AllImages } from "@/assets/AllImages";

const Loading = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-sidebar"
    >
      <div className="relative flex size-32 items-center justify-center">
        <span className="gs-loader-ping absolute inset-0 rounded-full border-2 border-secondary-color" />
        <span className="gs-loader-ping gs-loader-ping-delay absolute inset-0 rounded-full border-2 border-secondary-color" />
        <img
          src={AllImages.geminiSecureShield}
          alt=""
          className="relative h-20 w-auto drop-shadow-[0_0_24px_rgba(32,97,239,0.45)]"
        />
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <p className="text-2xl font-extrabold tracking-tight text-white">
          Gemini<span className="text-[#ef2b2d]">Secure</span>
        </p>
        <p className="flex items-center text-sm font-medium text-secondbase-color">
          Securing your session
          <span aria-hidden className="ml-0.5 flex">
            <span className="gs-loader-dot">.</span>
            <span className="gs-loader-dot [animation-delay:0.2s]">.</span>
            <span className="gs-loader-dot [animation-delay:0.4s]">.</span>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Loading;
