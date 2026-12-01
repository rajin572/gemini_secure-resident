import { AllImages } from "@/assets/AllImages";

const BrandLogo = () => {
  return (
    <span className="flex items-center gap-2">
      <img
        src={AllImages.geminiSecureShield}
        alt=""
        className="h-11 w-auto shrink-0 group-data-[collapsible=icon]:h-8"
      />
      <span className="flex flex-col whitespace-nowrap group-data-[collapsible=icon]:hidden">
        <span className="text-[17px] font-extrabold leading-tight tracking-tight text-white">
          Gemini<span className="text-[#ef2b2d]">Secure</span>
        </span>
        <span className="flex items-center gap-1.5 text-[8px] font-bold uppercase leading-none text-white">
          <span aria-hidden className="h-px flex-1 bg-white/60" />
          <span className="tracking-[0.3em]">Resident</span>
          <span aria-hidden className="h-px flex-1 bg-white/60" />
        </span>
      </span>
    </span>
  );
};

export default BrandLogo;
