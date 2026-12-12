import { useRef } from "react";
import { Mic, Square } from "lucide-react";
import {
  Control,
  FieldPath,
  FieldValues,
  PathValue,
  useController,
} from "react-hook-form";
import { cn } from "@/lib/utils";
import useSpeechToText from "@/hooks/useSpeechToText";

interface DictateButtonProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
  label?: string;
}

const DictateButton = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
>({
  control,
  name,
  label = "Dictate Description (Jamaican Speech-to-Text)",
}: DictateButtonProps<TFieldValues, TName>) => {
  const { field } = useController({ control, name });
  // Several phrases can arrive before the next render, so append to the latest text, not the rendered value.
  const valueRef = useRef("");
  valueRef.current = String(field.value ?? "");

  const { isListening, toggle } = useSpeechToText((text) => {
    if (!text) return;
    const current = valueRef.current;
    const separator = current && !/\s$/.test(current) ? " " : "";
    valueRef.current = `${current}${separator}${text}`;
    field.onChange(valueRef.current as PathValue<TFieldValues, TName>);
  });

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-black">{label}</p>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={isListening}
        className={cn(
          "flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border text-xs font-medium transition-colors",
          isListening
            ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
            : "border-blue-200 bg-blue-50 text-[#155dfc] hover:bg-blue-100"
        )}
      >
        {isListening ? (
          <>
            <Square className="size-3.5 animate-pulse fill-current" />
            <span>Listening... Click to Stop</span>
          </>
        ) : (
          <>
            <Mic className="size-3.5" />
            <span>Click to Dictate (Jamaican Speech-to-Text)</span>
          </>
        )}
      </button>
    </div>
  );
};

export default DictateButton;
