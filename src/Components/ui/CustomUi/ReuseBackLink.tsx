import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ReuseBackLinkProps {
  to: string;
  label: string;
  className?: string;
}

const ReuseBackLink = ({ to, label, className }: ReuseBackLinkProps) => {
  return (
    <Link
      to={to}
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium text-black transition-colors hover:text-[#155dfc]",
        className
      )}
    >
      <ArrowLeft className="size-4" />
      <span>{label}</span>
    </Link>
  );
};

export default ReuseBackLink;
