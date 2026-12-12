import { LogOut } from "lucide-react";
import useLogout from "@/hooks/useLogout";
import ReuseHeroBanner from "@/Components/ui/CustomUi/ReuseHeroBanner";

interface ProfileHeroBannerProps {
  lotLabel: string;
}

const ProfileHeroBanner = ({ lotLabel }: ProfileHeroBannerProps) => {
  const { handleLogout: handleSignOut } = useLogout();

  return (
    <ReuseHeroBanner
      title="My Profile"
      description="View and manage your personal information"
      action={
        <div className="flex items-center gap-3">
          {lotLabel && (
            <span className="inline-flex rounded-md bg-white px-3 py-2 text-xs font-semibold text-black">
              {lotLabel}
            </span>
          )}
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
