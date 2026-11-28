import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface CommunityBackButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

const CommunityBackButton = ({
  label,
  onClick,
  className,
}: CommunityBackButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-black transition-colors hover:text-[#155dfc]",
        className
      )}
    >
      <ArrowLeft className="size-4" />
      <span>{label}</span>
    </button>
  );
};

export default CommunityBackButton;
