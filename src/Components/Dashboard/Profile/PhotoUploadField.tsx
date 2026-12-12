import { Camera, Trash2 } from "lucide-react";
import {
  Control,
  FieldPath,
  FieldValues,
  PathValue,
  useController,
} from "react-hook-form";
import { Button } from "@/Components/ui/button";
import { FormUpload } from "@/Components/ui/CustomUi/ReuseForm/Form";
import InitialsAvatar from "@/Components/Dashboard/shared/InitialsAvatar";
import { UploadedFilesValue } from "@/schemas/upload";

interface PhotoUploadFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
  initialsFrom: string;
  buttonLabel: string;
  imageUrl?: string;
}

const PhotoUploadField = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>
>({
  control,
  name,
  initialsFrom,
  buttonLabel,
  imageUrl,
}: PhotoUploadFieldProps<TFieldValues, TName>) => {
  const { field } = useController({ control, name });
  const files = field.value as UploadedFilesValue | undefined;
  const selected = files?.[0];
  const preview = selected?.preview ?? imageUrl;

  const handleRemove = () => {
    if (selected) URL.revokeObjectURL(selected.preview);
    field.onChange([] as PathValue<TFieldValues, TName>);
  };

  return (
    <div className="flex items-center gap-4">
      <InitialsAvatar
        name={initialsFrom}
        imageUrl={preview}
        className="size-16 text-lg"
      />
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        <FormUpload
          control={control}
          name={name}
          className="w-fit max-w-full"
          tone="light"
          maxFiles={1}
          showCount={false}
          showFileList={false}
          title={buttonLabel}
          icon={<Camera className="size-3.5 shrink-0 text-white" />}
          dropzoneClassName="w-fit! max-w-full flex-row! gap-2 rounded-md! border-0! bg-[#155dfc]! px-4! py-2.5! hover:bg-[#0f4fe0]! [&_p]:text-left [&_p]:text-xs [&_p]:font-semibold [&_p]:text-white"
        />
        {selected && (
          <Button
            type="button"
            variant="outline"
            onClick={handleRemove}
            className="h-9 rounded-md border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-600 shadow-none hover:bg-red-100 hover:text-red-600"
          >
            <Trash2 className="size-3.5" />
            <span>Remove</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default PhotoUploadField;
