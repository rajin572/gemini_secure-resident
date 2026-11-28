import { Mic } from "lucide-react";

interface DictateButtonProps {
  label?: string;
}

const DictateButton = ({
  label = "Dictate Description (Jamaican Speech-to-Text)",
}: DictateButtonProps) => {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-black">{label}</p>
      <button
        type="button"
        className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-blue-200 bg-blue-50 text-xs font-medium text-[#155dfc] transition-colors hover:bg-blue-100"
      >
        <Mic className="size-3.5" />
        <span>Click to Dictate (Jamaican Speech-to-Text)</span>
      </button>
    </div>
  );
};

export default DictateButton;
