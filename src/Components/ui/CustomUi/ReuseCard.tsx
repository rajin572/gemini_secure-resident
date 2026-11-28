import { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const ReuseCard = ({ className, ...props }: ComponentProps<"div">) => {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white text-black shadow-sm",
        className
      )}
      {...props}
    />
  );
};

export default ReuseCard;
