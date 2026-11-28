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
import { IFamilyMember } from "@/types";
import PhotoUploadField from "./PhotoUploadField";
import { FAMILY_RELATIONS } from "./profileConstants";
// import { useCreateFamilyMemberMutation, useUpdateFamilyMemberMutation } from "@/redux/features/profile/profileApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface FamilyMemberFormProps {
  member?: IFamilyMember;
}

const BACK_ROUTE = "/admin/profile/household";

const FamilyMemberForm = ({ member }: FamilyMemberFormProps) => {
  const navigate = useNavigate();
  const isEdit = Boolean(member);

  const form = useForm<FamilyMemberFormValues>({
    resolver: zodResolver(isEdit ? editFamilyMemberSchema : addFamilyMemberSchema),
    defaultValues: {
      firstName: member?.firstName ?? "",
      lastName: member?.lastName ?? "",
      email: member?.email ?? "",
      phone: member?.phone ?? "",
      password: "",
      relation: member?.relation ?? "Son",
      photo: [],
    },
  });

  // TODO: wire to useCreateFamilyMemberMutation and useUpdateFamilyMemberMutation once the endpoints exist.
  // const [createMember] = useCreateFamilyMemberMutation();
  // const [updateMember] = useUpdateFamilyMemberMutation();

  const handleSubmit = async (_values: FamilyMemberFormValues) => {
    // const { photo, password, ...data } = _values;
    // const formData = new FormData();
    // formData.append("data", JSON.stringify(password ? { ...data, password } : data));
    // if (photo[0]) formData.append("image", photo[0].file);
    // const res = member
    //   ? await tryCatchWrapper(updateMember, { params: { id: member._id }, body: formData }, { toastLoadingMessage: "Saving member..." })
    //   : await tryCatchWrapper(createMember, { body: formData }, { toastLoadingMessage: "Saving member..." });
    // if (res?.success) {
    //   navigate(BACK_ROUTE);
    // }
    navigate(BACK_ROUTE);
  };

  const initialsFrom = member
    ? `${member.firstName} ${member.lastName}`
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
            imageUrl={member?.avatarUrl}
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
          />
          <FormInput
            control={form.control}
            name="phone"
            type="tel"
            label="Jamaican Phone (+1 876)"
            labelClassName={lightLabelClass}
            inputClassName={lightInputClass}
          />
          <FormPassword
            control={form.control}
            name="password"
            label={isEdit ? "New Password (Optional)" : "Password"}
            labelClassName={lightLabelClass}
            placeholder="••••••••••"
            inputClassName="h-[46px]! rounded-md! border-slate-200! bg-white! text-sm! text-black! shadow-none! placeholder:text-slate-400!"
            toggleButtonClassName="text-black"
          />
          <FormSelect
            control={form.control}
            name="relation"
            label="Household Type"
            labelClassName={lightLabelClass}
            placeholder="Select household type"
            triggerClassName={lightSelectTriggerClass}
            contentClassName={lightSelectContentClass}
          >
            {FAMILY_RELATIONS.map((relation) => (
              <SelectItem key={relation} value={relation}>
                {relation}
              </SelectItem>
            ))}
          </FormSelect>

          <Button type="submit" className={primaryButtonClass}>
            Save Household
          </Button>
        </FieldGroup>
      </ReuseableForm>
    </ReuseCard>
  );
};

export default FamilyMemberForm;
