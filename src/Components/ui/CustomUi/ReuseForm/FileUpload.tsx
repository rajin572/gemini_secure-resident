import { ReactNode, useRef } from "react";
import { Upload, File } from "lucide-react";
import { ImagePreview } from "../ReuseImagePreview";
import { MdDelete } from "react-icons/md";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface FileWithPreview {
  file: File;
  preview: string;
}

interface FileUploadProps {
  value?: FileWithPreview[];
  onChange: (files: FileWithPreview[]) => void;
  maxFiles?: number;
  accept?: string;
  className?: string;
  dropzoneClassName?: string;
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  showCount?: boolean;
  showFileList?: boolean;
  tone?: "dark" | "light";
  "aria-invalid"?: boolean;
}

const TONE_CLASSES = {
  dark: {
    dropzone:
      "border-secondary-color bg-base-color/5 hover:bg-base-color/10",
    title: "text-base-color",
    subtitle: "text-secondbase-color/80",
    chip: "border-secondary-color/50 bg-[#0d1930]",
    chipName: "text-base-color",
    chipSize: "text-secondbase-color/70",
  },
  light: {
    dropzone: "border-slate-300 bg-slate-50 hover:bg-slate-100",
    title: "text-black",
    subtitle: "text-black",
    chip: "border-slate-200 bg-white",
    chipName: "text-black",
    chipSize: "text-black",
  },
} as const;

export const FileUpload = ({
  value = [],
  onChange,
  maxFiles = 5,
  accept = "image/*",
  className = "",
  dropzoneClassName,
  title = "Click to upload or drag and drop",
  subtitle,
  icon,
  showCount = true,
  showFileList = true,
  tone = "dark",
}: FileUploadProps) => {
  const toneClasses = TONE_CLASSES[tone];
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    // A single-file field swaps the current file instead of rejecting the new pick.
    const isReplacing = maxFiles === 1 && files.length === 1;

    if (!isReplacing && value.length + files.length > maxFiles) {
      toast.error(`Maximum ${maxFiles} files allowed`);
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    const newFiles: FileWithPreview[] = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    if (isReplacing) {
      value.forEach((item) => URL.revokeObjectURL(item.preview));
      onChange(newFiles);
    } else {
      onChange([...value, ...newFiles]);
    }

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...value];
    URL.revokeObjectURL(newFiles[index].preview);
    newFiles.splice(index, 1);
    onChange(newFiles);
  };

  const isImage = (filename: string) =>
    /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(filename);

  const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "w-full flex flex-col items-center justify-center rounded-md border-2 border-dashed p-6 cursor-pointer transition-colors",
          toneClasses.dropzone,
          dropzoneClassName
        )}
      >
        {icon ?? <Upload className="size-6 mb-2 text-[#6b85ad]" />}
        <p className={cn("text-sm font-medium", toneClasses.title)}>{title}</p>
        {(subtitle || showCount) && (
          <p className={cn("text-xs mt-1", toneClasses.subtitle)}>
            {subtitle ?? `${value.length}/${maxFiles} files uploaded`}
          </p>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
        accept={accept}
        multiple={maxFiles > 1}
      />

      {showFileList && value.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {value.map((item, index) => (
            <div
              key={`${item.file.name}-${index}`}
              className={cn("relative p-2 group rounded-lg border overflow-hidden w-fit flex items-center justify-center gap-2", toneClasses.chip)}
            >
              <div className="flex items-center justify-center">
                {isImage(item.file.name) ? (
                  <ImagePreview
                    src={item.preview}
                    alt={item.file.name}
                    className="w-9 h-9 rounded object-cover"
                  />
                ) : (
                  <File className="size-7 text-[#6b85ad]" />
                )}
              </div>

              <div>
                <p
                  className={cn("text-xs font-medium truncate max-w-[160px]", toneClasses.chipName)}
                  title={item.file.name}
                >
                  {item.file.name?.slice(0, 40)}
                </p>
                <p className={cn("text-[11px]", toneClasses.chipSize)}>
                  {(item.file.size / 1024).toFixed(1)} KB
                </p>
              </div>

              <button
                type="button"
                aria-label="Remove file"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(index);
                }}
                className="text-error/80 hover:text-error transition-colors cursor-pointer p-1"
              >
                <MdDelete className="size-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
