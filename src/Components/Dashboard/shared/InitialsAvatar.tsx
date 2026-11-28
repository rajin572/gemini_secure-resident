import { cn } from "@/lib/utils";
import { getInitials } from "@/utils/getInitials";

interface InitialsAvatarProps {
  name: string;
  imageUrl?: string;
  className?: string;
}

const InitialsAvatar = ({ name, imageUrl, className }: InitialsAvatarProps) => {
  return (
    <span
      className={cn(
        "flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#2b4478] bg-[#07214b] text-sm font-semibold text-white",
        className
      )}
    >
      {imageUrl ? (
        <img src={imageUrl} alt={name} className="size-full object-cover" />
      ) : (
        getInitials(name)
      )}
    </span>
  );
};

export default InitialsAvatar;
