import { Camera } from "lucide-react";
import { Control, FieldPath, FieldValues, useWatch } from "react-hook-form";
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
  const files = useWatch({ control, name }) as UploadedFilesValue | undefined;
  const preview = files?.[0]?.preview ?? imageUrl;

  return (
    <div className="flex items-center gap-4">
      <InitialsAvatar
        name={initialsFrom}
        imageUrl={preview}
        className="size-16 text-lg"
      />
      <div className="min-w-0 flex-1">
        <FormUpload
          control={control}
          name={name}
          tone="light"
          maxFiles={1}
          showCount={false}
          showFileList={false}
          title={buttonLabel}
          icon={<Camera className="size-3.5 shrink-0 text-white" />}
          dropzoneClassName="w-fit! max-w-full flex-row! gap-2 rounded-md! border-0! bg-[#155dfc]! px-4! py-2.5! hover:bg-[#0f4fe0]! [&_p]:text-left [&_p]:text-xs [&_p]:font-semibold [&_p]:text-white"
        />
      </div>
    </div>
  );
};

export default PhotoUploadField;
