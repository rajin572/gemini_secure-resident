import { cn } from "@/lib/utils";

interface CommunitySectionLabelProps {
  children: string;
  className?: string;
}

const CommunitySectionLabel = ({
  children,
  className,
}: CommunitySectionLabelProps) => {
  return (
    <h3
      className={cn(
        "text-xs font-bold uppercase tracking-wide text-black",
        className
      )}
    >
      {children}
    </h3>
  );
};

export default CommunitySectionLabel;
