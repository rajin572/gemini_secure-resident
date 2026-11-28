import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import {
  FormInput,
  FormSelect,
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
import {
  emergencyContactSchema,
  EmergencyContactFormValues,
} from "@/schemas/profile";
import { IEmergencyContact } from "@/types";
import PhotoUploadField from "./PhotoUploadField";
import { CONTACT_RELATIONS } from "./profileConstants";
// import { useCreateEmergencyContactMutation, useUpdateEmergencyContactMutation } from "@/redux/features/profile/profileApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface EmergencyContactFormProps {
  contact?: IEmergencyContact;
}

const BACK_ROUTE = "/admin/profile/emergency-contacts";

const EmergencyContactForm = ({ contact }: EmergencyContactFormProps) => {
  const navigate = useNavigate();
  const form = useForm<EmergencyContactFormValues>({
    resolver: zodResolver(emergencyContactSchema),
    defaultValues: {
      firstName: contact?.firstName ?? "",
      lastName: contact?.lastName ?? "",
      relation: contact?.relation ?? "Son",
      phone: contact?.phone ?? "",
      email: contact?.email ?? "",
      photo: [],
    },
  });

  // TODO: wire to useCreateEmergencyContactMutation and useUpdateEmergencyContactMutation once the endpoints exist.
  // const [createContact] = useCreateEmergencyContactMutation();
  // const [updateContact] = useUpdateEmergencyContactMutation();

  const handleSubmit = async (_values: EmergencyContactFormValues) => {
    // const { photo, ...data } = _values;
    // const formData = new FormData();
    // formData.append("data", JSON.stringify({ ...data, email: data.email || undefined }));
    // if (photo[0]) formData.append("image", photo[0].file);
    // const res = contact
    //   ? await tryCatchWrapper(updateContact, { params: { id: contact._id }, body: formData }, { toastLoadingMessage: "Saving contact..." })
    //   : await tryCatchWrapper(createContact, { body: formData }, { toastLoadingMessage: "Saving contact..." });
    // if (res?.success) {
    //   navigate(BACK_ROUTE);
    // }
    navigate(BACK_ROUTE);
  };

  const initialsFrom = contact
    ? `${contact.firstName} ${contact.lastName}`
    : "Emergency Contact";

  return (
    <ReuseCard className="max-w-2xl p-5 sm:p-6">
      <h2 className="text-2xl font-semibold tracking-tight text-black">
        {contact ? "Edit Emergency Contact" : "Add Emergency Contact"}
      </h2>

      <ReuseableForm
        id="emergency-contact-form"
        form={form}
        onSubmit={handleSubmit}
        className="mt-4"
      >
        <FieldGroup className="gap-4">
          <PhotoUploadField
            control={form.control}
            name="photo"
            initialsFrom={initialsFrom}
            buttonLabel="Upload Contact Photo (JPG/PNG Max 5MB)"
            imageUrl={contact?.avatarUrl}
          />

          <div className="grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2">
            <FormInput
              control={form.control}
              name="firstName"
              label="First Name"
              labelClassName={lightLabelClass}
              inputClassName={lightInputClass}
            />
            <FormInput
              control={form.control}
              name="lastName"
              label="Last Name"
              labelClassName={lightLabelClass}
              inputClassName={lightInputClass}
            />
          </div>
          <FormSelect
            control={form.control}
            name="relation"
            label="Contact Type"
            labelClassName={lightLabelClass}
            placeholder="Select contact type"
            triggerClassName={lightSelectTriggerClass}
            contentClassName={lightSelectContentClass}
          >
            {CONTACT_RELATIONS.map((relation) => (
              <SelectItem key={relation} value={relation}>
                {relation}
              </SelectItem>
            ))}
          </FormSelect>
          <FormInput
            control={form.control}
            name="phone"
            type="tel"
            label="Jamaican Phone (+1 876)"
            labelClassName={lightLabelClass}
            inputClassName={lightInputClass}
          />
          <FormInput
            control={form.control}
            name="email"
            type="email"
            label="Email Address (Optional)"
            labelClassName={lightLabelClass}
            inputClassName={lightInputClass}
          />

          <Button type="submit" className={primaryButtonClass}>
            Save Emergency Contact
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default EmergencyContactForm;
