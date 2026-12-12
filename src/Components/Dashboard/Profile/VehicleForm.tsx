import { Camera } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import AttachmentThumbnails from "@/Components/ui/CustomUi/AttachmentViewer/AttachmentThumbnails";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import {
  FormInput,
  FormSelect,
  FormUpload,
  ReuseableForm,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import {
  lightInputClass,
  lightLabelClass,
  lightSelectContentClass,
  lightSelectTriggerClass,
  primaryButtonClass,
} from "@/Components/Dashboard/shared/formStyles";
import { vehicleSchema, VehicleFormValues } from "@/schemas/profile";
import { IVehicle } from "@/types";
import {
  useCreateVehicleMutation,
  useUpdateVehicleMutation,
} from "@/redux/features/profile/profileApi";
import { toFormData } from "@/utils/authCookies";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { VEHICLE_COLORS, VEHICLE_TYPES } from "./profileConstants";
import { getUploadedImageUrl } from "./profileUtils";
import { withCurrentOption } from "./profileUtils";

interface VehicleFormProps {
  vehicle?: IVehicle;
}

const BACK_ROUTE = "/admin/profile/vehicles";

const VehicleForm = ({ vehicle }: VehicleFormProps) => {
  const navigate = useNavigate();
  const form = useForm<VehicleFormValues>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      vehicleType: vehicle?.vehicle_type ?? "SUV",
      licensePlate: vehicle?.license_plate ?? "",
      model: vehicle?.make_and_model ?? "",
      color: vehicle?.color ?? "Silver",
      image: [],
    },
  });

  const savedImageUrl = getUploadedImageUrl(vehicle?.attachment);
  const newImageCount = form.watch("image").length;

  const [createVehicle, { isLoading: isCreating }] = useCreateVehicleMutation();
  const [updateVehicle, { isLoading: isUpdating }] = useUpdateVehicleMutation();

  const handleSubmit = async (values: VehicleFormValues) => {
    const body = toFormData({
      license_plate: values.licensePlate,
      make_and_model: values.model,
      color: values.color,
      vehicle_type: values.vehicleType,
      _method: vehicle ? "PUT" : undefined,
    });
    const attachment = values.image[0]?.file;
    if (attachment) body.append("attachment", attachment);

    const res = vehicle
      ? await tryCatchWrapper(
          updateVehicle,
          { params: { id: vehicle.id }, body },
          { toastLoadingMessage: "Saving vehicle..." },
        )
      : await tryCatchWrapper(
          createVehicle,
          { body },
          { toastLoadingMessage: "Saving vehicle..." },
        );
    if (res?.success) {
      navigate(BACK_ROUTE);
    }
  };

  return (
    <ReuseCard className="max-w-2xl p-5 sm:p-6">
      <h2 className="text-2xl font-semibold tracking-tight text-black">
        {vehicle ? "Edit Vehicle" : "Add Vehicle"}
      </h2>

      <ReuseableForm
        id="vehicle-form"
        form={form}
        onSubmit={handleSubmit}
        className="mt-3"
      >
        <FieldGroup className="gap-4">
          <FormSelect
            control={form.control}
            name="vehicleType"
            label="Vehicle Type"
            labelClassName={lightLabelClass}
            placeholder="Select vehicle type"
            triggerClassName={lightSelectTriggerClass}
            contentClassName={lightSelectContentClass}
          >
            {withCurrentOption(VEHICLE_TYPES, vehicle?.vehicle_type).map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </FormSelect>
          <FormInput
            control={form.control}
            name="licensePlate"
            label="License Plate Number"
            labelClassName={lightLabelClass}
            placeholder="e.g., 6546 KL"
            inputClassName={lightInputClass}
          />
          <FormInput
            control={form.control}
            name="model"
            label="Vehicle Model & Make"
            labelClassName={lightLabelClass}
            placeholder="e.g. Toyota RAV4 2023"
            inputClassName={lightInputClass}
          />
          <FormSelect
            control={form.control}
            name="color"
            label="Vehicle Color"
            labelClassName={lightLabelClass}
            placeholder="Select color"
            triggerClassName={lightSelectTriggerClass}
            contentClassName={lightSelectContentClass}
          >
            {withCurrentOption(VEHICLE_COLORS, vehicle?.color).map((color) => (
              <SelectItem key={color} value={color}>
                {color}
              </SelectItem>
            ))}
          </FormSelect>
          <FormUpload
            control={form.control}
            name="image"
            label="Vehicle Image"
            labelClassName={lightLabelClass}
            tone="light"
            maxFiles={1}
            showCount={false}
            title="Click to attach image (JPG/PNG Up to 5MB)"
            icon={<Camera className="size-4 text-[#155dfc]" />}
            dropzoneClassName="h-[52px] flex-row gap-2 rounded-lg p-0 [&_p]:text-xs"
          />
          {savedImageUrl && newImageCount === 0 && (
            <div className="-mt-1 flex items-center gap-3">
              <AttachmentThumbnails files={[savedImageUrl]} thumbClassName="size-14" />
              <p className="text-xs text-slate-500">
                Current image — tap to view. Attach a new one to replace it.
              </p>
            </div>
          )}

          <Button
            type="submit"
            disabled={isCreating || isUpdating}
            className={primaryButtonClass}
          >
            Save Vehicle
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default VehicleForm;
