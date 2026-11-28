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
        <p className="text-xs sm:text-sm font-medium text-black">
          Welcome Back,
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black mt-0.5">
          {residentName}
        </h1>
        <p className="text-xs sm:text-[13px] font-medium text-black mt-0.5">
          {lotLabel} | {communityName}
        </p>
      </div>

      <Link
        to="/admin/profile"
        className="inline-flex items-center justify-center gap-1.5 self-start sm:self-auto rounded-full bg-[#0d5ef4] hover:bg-[#0b52d6] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors"
      >
        <span>My Profile</span>
        <ChevronRight className="size-4" />
      </Link>
    </div>
  );
};

export default HomeHeader;
