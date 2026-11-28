import ReuseHeroBanner from "@/Components/ui/CustomUi/ReuseHeroBanner";

interface DuesHeroBannerProps {
  communityName: string;
  lotLabel: string;
}

const DuesHeroBanner = ({ communityName, lotLabel }: DuesHeroBannerProps) => {
  return (
    <ReuseHeroBanner
      title="Community Dues"
      description={communityName}
      action={
        <span className="inline-flex rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-black">
          {lotLabel}
        </span>
      }
    />
  );
};

export default DuesHeroBanner;
