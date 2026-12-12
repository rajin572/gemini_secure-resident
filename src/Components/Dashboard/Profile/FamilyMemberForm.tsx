import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import {
  FormInput,
  FormPassword,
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
  addFamilyMemberSchema,
  editFamilyMemberSchema,
  FamilyMemberFormValues,
} from "@/schemas/profile";
import { IResidentHouseholdMember } from "@/types";
import {
  useCreateHouseholdMutation,
  useUpdateHouseholdMutation,
} from "@/redux/features/profile/profileApi";
import { toFormData } from "@/utils/authCookies";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import PhotoUploadField from "./PhotoUploadField";
import { FAMILY_RELATIONS } from "./profileConstants";
import { getUploadedImageUrl, withCurrentOption } from "./profileUtils";

interface FamilyMemberFormProps {
  member?: IResidentHouseholdMember;
}

const BACK_ROUTE = "/admin/profile/household";

const FamilyMemberForm = ({ member }: FamilyMemberFormProps) => {
  const navigate = useNavigate();
  const isEdit = Boolean(member);

  const form = useForm<FamilyMemberFormValues>({
    resolver: zodResolver(isEdit ? editFamilyMemberSchema : addFamilyMemberSchema),
    defaultValues: {
      firstName: member?.user.first_name ?? "",
      lastName: member?.user.last_name ?? "",
      email: member?.user.email ?? "",
      phone: member?.user.phone ?? "",
      password: "",
      relation: member?.household_type ?? "Son",
      photo: [],
    },
  });

  const [createMember, { isLoading: isCreating }] = useCreateHouseholdMutation();
  const [updateMember, { isLoading: isUpdating }] = useUpdateHouseholdMutation();

  // The update endpoint does not accept email or password, so both stay create-only.
  const handleSubmit = async (values: FamilyMemberFormValues) => {
    const shared = {
      first_name: values.firstName,
      last_name: values.lastName,
      phone: values.phone,
      household_type: values.relation,
    };
    const body = member
      ? toFormData({ ...shared, _method: "PUT" })
      : toFormData({ ...shared, email: values.email, password: values.password });
    const avatar = values.photo[0]?.file;
    if (avatar) body.append("avatar", avatar);

    const res = member
      ? await tryCatchWrapper(
          updateMember,
          { params: { id: member.id }, body },
          { toastLoadingMessage: "Saving member..." },
        )
      : await tryCatchWrapper(
          createMember,
          { body },
          { toastLoadingMessage: "Saving member..." },
        );
    if (res?.success) {
      navigate(BACK_ROUTE);
    }
  };

  const initialsFrom = member
    ? `${member.user.first_name} ${member.user.last_name}`
    : "Household Member";

  return (
    <ReuseCard className="max-w-2xl p-5 sm:p-6">
      <h2 className="text-2xl font-semibold tracking-tight text-black">
        {isEdit ? "Edit Household Member" : "Add Household Member"}
      </h2>

      <ReuseableForm
        id="family-member-form"
        form={form}
        onSubmit={handleSubmit}
        className="mt-4"
      >
        <FieldGroup className="gap-4">
          <PhotoUploadField
            control={form.control}
            name="photo"
            initialsFrom={initialsFrom}
            buttonLabel="Upload Household Photo (JPG/PNG Max 5MB)"
            imageUrl={getUploadedImageUrl(member?.user.avatar)}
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
          <FormInput
            control={form.control}
            name="email"
            type="email"
            label="Email Address"
            labelClassName={lightLabelClass}
            inputClassName={lightInputClass}
            disabled={isEdit}
          />
          <FormInput
            control={form.control}
            name="phone"
            type="tel"
            label="Jamaican Phone (+1 876)"
            labelClassName={lightLabelClass}
            inputClassName={lightInputClass}
          />
          {!isEdit && (
            <FormPassword
              control={form.control}
              name="password"
              label="Password"
              labelClassName={lightLabelClass}
              placeholder="••••••••••"
              inputClassName="h-[46px]! rounded-md! border-slate-200! bg-white! text-sm! text-black! shadow-none! placeholder:text-slate-400!"
              toggleButtonClassName="text-black"
            />
          )}
          <FormSelect
            control={form.control}
            name="relation"
            label="Household Type"
            labelClassName={lightLabelClass}
            placeholder="Select household type"
            triggerClassName={lightSelectTriggerClass}
            contentClassName={lightSelectContentClass}
          >
            {withCurrentOption(FAMILY_RELATIONS, member?.household_type).map(
              (relation) => (
                <SelectItem key={relation} value={relation}>
                  {relation}
                </SelectItem>
              ),
            )}
          </FormSelect>

          <Button
            type="submit"
            disabled={isCreating || isUpdating}
            className={primaryButtonClass}
          >
            Save Household
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default FamilyMemberForm;
