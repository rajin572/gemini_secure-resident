import { LogOut } from "lucide-react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import ReuseHeroBanner from "@/Components/ui/CustomUi/ReuseHeroBanner";

interface ProfileHeroBannerProps {
  lotLabel: string;
}

const ProfileHeroBanner = ({ lotLabel }: ProfileHeroBannerProps) => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    Cookies.remove("gemini_secure_community_accessToken");
    navigate("/sign-in", { replace: true });
  };

  return (
    <ReuseHeroBanner
      title="My Profile"
      description="View and manage your personal information"
      action={
        <div className="flex items-center gap-3">
          <span className="inline-flex rounded-md bg-white px-3 py-2 text-xs font-semibold text-black">
            {lotLabel}
          </span>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            <LogOut className="size-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      }
    />
  );
};

export default ProfileHeroBanner;
