import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight, Upload } from "lucide-react";
import { Button } from "@/Components/ui/button";
import {
  FormPassword,
  FormUpload,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FieldGroup } from "@/Components/ui/field";
import {
  authButtonClassName,
  authInputClassName,
  authLabelClassName,
  authPasswordToggleClassName,
  authSecondaryButtonClassName,
} from "@/Components/Shared/AuthLayout";
import { cn } from "@/lib/utils";
import {
  activationIdentitySchema,
  ActivationIdentityFormValues,
} from "@/schemas/accountActivation";
// import { useDeleteActivationDocumentMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface IdentityVerificationStepProps {
  defaultValues: ActivationIdentityFormValues;
  onBack: () => void;
  onNext: (values: ActivationIdentityFormValues) => void;
}

const IdentityVerificationStep = ({
  defaultValues,
  onBack,
  onNext,
}: IdentityVerificationStepProps) => {
  const form = useForm<ActivationIdentityFormValues>({
    resolver: zodResolver(activationIdentitySchema),
    defaultValues,
  });

  // TODO: wire to useDeleteActivationDocumentMutation when removing server-stored proof of identity files.
  // const [deleteActivationDocument] = useDeleteActivationDocumentMutation();
  // const handleRemoveUploadedDocument = async (documentId: string) => {
  //   await tryCatchWrapper(
  //     deleteActivationDocument,
  //     { params: { documentId } },
  //     { toastLoadingMessage: "Removing document..." }
  //   );
  // };

  return (
    <ReuseableForm form={form} onSubmit={onNext}>
      <FieldGroup className="gap-4">
        <FormUpload
          control={form.control}
          name="documents"
          label="Proof of Identity (Max 3)"
          labelClassName={authLabelClassName}
          maxFiles={3}
          accept=".pdf,.jpg,.jpeg,.png,image/*,application/pdf"
          dropzoneClassName="rounded-xl border border-dashed border-[#273d66] bg-[#0e1b33]/70 hover:bg-[#132342] py-6"
          icon={<Upload className="size-5 mb-2 text-[#6b85ad]" />}
          title="Click to attach document"
          subtitle="PDF, JPG or PNG (Up to 15MB)"
          showCount={false}
        />

        <FormPassword
          control={form.control}
          name="password"
          label="Create App Log In Password"
          labelClassName={authLabelClassName}
          placeholder="Enter your password"
          inputClassName={authInputClassName}
          toggleButtonClassName={authPasswordToggleClassName}
        />

        <FormPassword
          control={form.control}
          name="confirmPassword"
          label="Confirm Log In Password"
          labelClassName={authLabelClassName}
          placeholder="Enter your password"
          inputClassName={authInputClassName}
          toggleButtonClassName={authPasswordToggleClassName}
        />

        <div className="flex items-center gap-3 pt-1">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className={cn(authSecondaryButtonClassName, "px-5 shrink-0")}
          >
            Back
          </Button>

          <Button className={authButtonClassName} type="submit">
            <span>Continue</span>
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </FieldGroup>
    </ReuseableForm>
  );
};

export default IdentityVerificationStep;
