import { AllImages } from "@/assets/AllImages";

interface EstateHeroBannerProps {
  communityName?: string;
}

const EstateHeroBanner = ({
  communityName = "Phoenix Park Village 1",
}: EstateHeroBannerProps) => {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#dbeafe] shadow-xs h-44 sm:h-52 lg:h-[220px]">
      <img
        src={AllImages.homeEstateBanner}
        alt={`${communityName} gated entrance illustration`}
        className="h-full w-full object-cover object-center"
      />
    </div>
  );
};

export default EstateHeroBanner;
