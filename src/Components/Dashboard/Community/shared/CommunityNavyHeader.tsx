import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CommunityNavyHeaderProps {
  children: ReactNode;
  className?: string;
}

const CommunityNavyHeader = ({
  children,
  className,
}: CommunityNavyHeaderProps) => {
  return (
    <div className={cn("bg-[#082554] px-5 py-5 text-white sm:px-8", className)}>
      {children}
    </div>
  );
};

export default CommunityNavyHeader;
