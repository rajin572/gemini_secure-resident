import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface HomeHeaderProps {
  residentName: string;
  lotLabel: string;
  communityName: string;
}

const HomeHeader = ({
  residentName,
  lotLabel,
  communityName,
}: HomeHeaderProps) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <p className="text-sm sm:text-base font-medium text-black">
          Welcome Back,
        </p>
        <h1 className="text-2xl sm:text-[32px] sm:leading-9 font-bold tracking-tight text-black">
          {residentName}
        </h1>
        <p className="text-sm sm:text-base font-medium text-black">
          {lotLabel} | {communityName}
        </p>
      </div>

      <Link
        to="/admin/profile"
        className="inline-flex items-center justify-center gap-1.5 self-start sm:self-auto h-10 rounded-full bg-[#0e5cff] hover:bg-[#0b4fe0] px-5 text-sm font-semibold text-white shadow-xs transition-colors"
      >
        <span>My Profile</span>
        <ChevronRight className="size-4" />
      </Link>
    </div>
  );
};

export default HomeHeader;
