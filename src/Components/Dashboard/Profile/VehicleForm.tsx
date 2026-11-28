import { Camera } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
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
import { IResidentVehicle } from "@/types";
import { VEHICLE_COLORS, VEHICLE_TYPES } from "./profileConstants";
// import { useCreateVehicleMutation, useUpdateVehicleMutation } from "@/redux/features/profile/profileApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface VehicleFormProps {
  vehicle?: IResidentVehicle;
}

const BACK_ROUTE = "/admin/profile/vehicles";

const VehicleForm = ({ vehicle }: VehicleFormProps) => {
  const navigate = useNavigate();
  const form = useForm<VehicleFormValues>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      vehicleType: vehicle?.vehicleType ?? "SUV",
      licensePlate: vehicle?.licensePlate ?? "",
      model: vehicle?.model ?? "",
      color: vehicle?.color ?? "Silver",
      image: [],
    },
  });

  // TODO: wire to useCreateVehicleMutation and useUpdateVehicleMutation once the endpoints exist.
  // const [createVehicle] = useCreateVehicleMutation();
  // const [updateVehicle] = useUpdateVehicleMutation();

  const handleSubmit = async (_values: VehicleFormValues) => {
    // const { image, ...data } = _values;
    // const formData = new FormData();
    // formData.append("data", JSON.stringify(data));
    // if (image[0]) formData.append("image", image[0].file);
    // const res = vehicle
    //   ? await tryCatchWrapper(updateVehicle, { params: { id: vehicle._id }, body: formData }, { toastLoadingMessage: "Saving vehicle..." })
    //   : await tryCatchWrapper(createVehicle, { body: formData }, { toastLoadingMessage: "Saving vehicle..." });
    // if (res?.success) {
    //   navigate(BACK_ROUTE);
    // }
    navigate(BACK_ROUTE);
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
            {VEHICLE_TYPES.map((type) => (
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
            {VEHICLE_COLORS.map((color) => (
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

          <Button type="submit" className={primaryButtonClass}>
            Save Vehicle
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default VehicleForm;
