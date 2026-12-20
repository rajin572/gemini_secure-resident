import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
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
import { IMeUser } from "@/types";
import { useGetCommunityListQuery } from "@/redux/features/auth/authApi";
import {
  useUpdateAvatarMutation,
  useUpdateProfileMutation,
} from "@/redux/features/profile/profileApi";
import { toFormData } from "@/utils/authCookies";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import PhotoUploadField from "./PhotoUploadField";
import { getUploadedImageUrl, withCurrentOption } from "./profileUtils";

interface PersonalInfoFormProps {
  user: IMeUser;
}

const PersonalInfoForm = ({ user }: PersonalInfoFormProps) => {
  const navigate = useNavigate();
  const resident = user.resident;
  const fullName = `${user.first_name} ${user.last_name}`;

  const form = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      firstName: user.first_name,
      lastName: user.last_name,
      email: user.email,
      phone: user.phone ?? "",
      communityId: resident ? String(resident.community_id) : "",
      phase: resident?.phase ?? "",
      lotNumber: resident?.lot_number ?? "",
      photo: [],
    },
  });

  const { data: communityData, isLoading: isCommunityLoading } =
    useGetCommunityListQuery();
  const communities = communityData?.data ?? [];

  // Phases come from the chosen community (community-list). The saved phase
  // stays selectable while the resident keeps their own community.
  const communityId = useWatch({ control: form.control, name: "communityId" });
  const phase = useWatch({ control: form.control, name: "phase" });
  const isOwnCommunity =
    !!resident && communityId === String(resident.community_id);
  const communityPhases =
    communities.find((community) => String(community.id) === communityId)
      ?.phases ?? [];
  const phaseOptions = isOwnCommunity
    ? withCurrentOption(communityPhases, resident?.phase)
    : communityPhases;

  // Switching community clears a phase that the new community doesn't have.
  useEffect(() => {
    if (isCommunityLoading || !phase) return;
    if (!phaseOptions.includes(phase)) {
      form.setValue("phase", "", { shouldValidate: false });
    }
  }, [form, isCommunityLoading, phase, phaseOptions]);
  const [updateProfile, { isLoading: isSavingProfile }] =
    useUpdateProfileMutation();
  const [updateAvatar, { isLoading: isSavingAvatar }] = useUpdateAvatarMutation();

  // Email is not editable; resident type and street are not on this screen, so their current values are re-sent.
  const handleSubmit = async (values: PersonalInfoFormValues) => {
    const body = toFormData({
      community_id: values.communityId,
      first_name: values.firstName,
      last_name: values.lastName,
      email: user.email,
      phone: values.phone,
      resident_type: resident?.resident_type,
      phase: values.phase,
      lot_number: values.lotNumber,
      street: resident?.street,
    });
    const res = await tryCatchWrapper(
      updateProfile,
      { body },
      { toastLoadingMessage: "Saving changes..." },
    );
    if (!res?.success) return;

    const avatar = values.photo[0]?.file;
    if (avatar) {
      const avatarBody = new FormData();
      avatarBody.append("avatar", avatar);
      const avatarRes = await tryCatchWrapper(
        updateAvatar,
        { body: avatarBody },
        { toastLoadingMessage: "Uploading photo..." },
      );
      if (!avatarRes?.success) return;
    }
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
            initialsFrom={fullName}
            buttonLabel="Change Photo (JPG/PNG Max 5MB)"
            imageUrl={getUploadedImageUrl(user.avatar)}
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
            inputClassName={lightInputClass}
            disabled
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
          <FormSelect
            control={form.control}
            name="communityId"
            label="Community Name"
            labelClassName={lightLabelClass}
            placeholder={
              isCommunityLoading ? "Loading communities..." : "Select community"
            }
            triggerClassName={lightSelectTriggerClass}
            contentClassName={lightSelectContentClass}
          >
            {communities.map((community) => (
              <SelectItem key={community.id} value={String(community.id)}>
                {community.name}
              </SelectItem>
            ))}
          </FormSelect>
          <div className="grid grid-cols-1 items-start gap-4 min-[480px]:grid-cols-2">
            <FormSelect
              control={form.control}
              name="phase"
              label="Phase"
              labelClassName={lightLabelClass}
              placeholder={
                isCommunityLoading
                  ? "Loading phases..."
                  : phaseOptions.length === 0
                  ? "No phases for this community"
                  : "Select phase"
              }
              disabled={!isCommunityLoading && phaseOptions.length === 0}
              triggerClassName={lightSelectTriggerClass}
              contentClassName={lightSelectContentClass}
            >
              {phaseOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </FormSelect>
            <FormInput
              control={form.control}
              name="lotNumber"
              label="Lot Number"
              labelClassName={lightLabelClass}
              placeholder="125"
              inputClassName={lightInputClass}
            />
          </div>

          <Button type="submit" disabled={isSavingProfile || isSavingAvatar} className={primaryButtonClass}>
            Save Changes
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default PersonalInfoForm;
