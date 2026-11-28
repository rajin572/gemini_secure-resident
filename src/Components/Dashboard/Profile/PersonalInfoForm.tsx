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
  personalInfoSchema,
  PersonalInfoFormValues,
} from "@/schemas/profile";
import { IResidentProfile } from "@/types";
import PhotoUploadField from "./PhotoUploadField";
import { PHASE_OPTIONS } from "./profileConstants";
// import { useUpdateProfileMutation } from "@/redux/features/profile/profileApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface PersonalInfoFormProps {
  profile: IResidentProfile;
}

const PersonalInfoForm = ({ profile }: PersonalInfoFormProps) => {
  const navigate = useNavigate();
  const form = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      phone: profile.phone,
      communityName: profile.communityName,
      phaseLabel: profile.phaseLabel,
      lotLabel: profile.lotLabel,
      photo: [],
    },
  });

  // TODO: wire to useUpdateProfileMutation once the endpoint exists.
  // const [updateProfile] = useUpdateProfileMutation();

  const handleSubmit = async (_values: PersonalInfoFormValues) => {
    // const { photo, ...data } = _values;
    // const formData = new FormData();
    // formData.append("data", JSON.stringify(data));
    // if (photo[0]) formData.append("image", photo[0].file);
    // const res = await tryCatchWrapper(
    //   updateProfile,
    //   { body: formData },
    //   { toastLoadingMessage: "Saving changes..." }
    // );
    // if (res?.success) {
    //   navigate("/admin/profile");
    // }
    navigate("/admin/profile");
  };

  return (
    <ReuseCard className="max-w-2xl p-5 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-black">
        Edit Personal Information
      </h2>
      <p className="mt-1 text-xs text-black">
        Update your personal details. This information is used for community
        communication and security purposes.
      </p>

      <ReuseableForm
        id="personal-info-form"
        form={form}
        onSubmit={handleSubmit}
        className="mt-5"
      >
        <FieldGroup className="gap-4">
          <PhotoUploadField
            control={form.control}
            name="photo"
            initialsFrom={`${profile.firstName} ${profile.lastName}`}
            buttonLabel="Change Photo (JPG/PNG Max 5MB)"
            imageUrl={profile.avatarUrl}
          />

          <div className="grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2">
            <FormInput
              control={form.control}
              name="firstName"
              label="First Name"
              labelClassName={lightLabelClass}
              placeholder="First name"
              inputClassName={lightInputClass}
            />
            <FormInput
              control={form.control}
              name="lastName"
              label="Last Name"
              labelClassName={lightLabelClass}
              placeholder="Last name"
              inputClassName={lightInputClass}
            />
          </div>
          <FormInput
            control={form.control}
            name="email"
            type="email"
            label="Email Address"
            labelClassName={lightLabelClass}
            placeholder="example@gmail.com"
            inputClassName={lightInputClass}
          />
          <FormInput
            control={form.control}
            name="phone"
            type="tel"
            label="Jamaican Phone (+1 876)"
            labelClassName={lightLabelClass}
            placeholder="+1 876 555 0100"
            inputClassName={lightInputClass}
          />
          <FormInput
            control={form.control}
            name="communityName"
            label="Community Name"
            labelClassName={lightLabelClass}
            placeholder="Community name"
            inputClassName={lightInputClass}
          />
          <div className="grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2">
            <FormSelect
              control={form.control}
              name="phaseLabel"
              label="Phase"
              labelClassName={lightLabelClass}
              placeholder="Select phase"
              triggerClassName={lightSelectTriggerClass}
              contentClassName={lightSelectContentClass}
            >
              {PHASE_OPTIONS.map((phase) => (
                <SelectItem key={phase} value={phase}>
                  {phase}
                </SelectItem>
              ))}
            </FormSelect>
            <FormInput
              control={form.control}
              name="lotLabel"
              label="Lot Number"
              labelClassName={lightLabelClass}
              placeholder="Lot 125"
              inputClassName={lightInputClass}
            />
          </div>

          <Button type="submit" className={primaryButtonClass}>
            Save Changes
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default PersonalInfoForm;
