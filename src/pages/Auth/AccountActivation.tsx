import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "@/Components/Shared/AuthLayout";
import ActivationStepper, {
  ActivationWizardStep,
} from "@/Components/Auth/AccountActivation/ActivationStepper";
import PersonalInfoStep from "@/Components/Auth/AccountActivation/PersonalInfoStep";
import UnitInfoStep from "@/Components/Auth/AccountActivation/UnitInfoStep";
import IdentityVerificationStep from "@/Components/Auth/AccountActivation/IdentityVerificationStep";
import ConfirmationStep from "@/Components/Auth/AccountActivation/ConfirmationStep";
import VerifyNumberView from "@/Components/Auth/AccountActivation/VerifyNumberView";
import {
  ActivationConfirmationFormValues,
  ActivationIdentityFormValues,
  ActivationPersonalFormValues,
  ActivationUnitFormValues,
} from "@/schemas/accountActivation";
// import { useActivateAccountMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

type ActivationFlowStep = ActivationWizardStep | "verify";

const AccountActivation = () => {
  const router = useNavigate();
  const [flowStep, setFlowStep] = useState<ActivationFlowStep>(1);

  const [personalData, setPersonalData] =
    useState<ActivationPersonalFormValues>({
      communityName: "Phoenix Park Village 1",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: "HOMEOWNER",
    });

  const [unitData, setUnitData] = useState<ActivationUnitFormValues>({
    phase: "Phase 1",
    lotNumber: "Lot 125",
    streetName: "Orchid Way",
  });

  const [identityData, setIdentityData] =
    useState<ActivationIdentityFormValues>({
      documents: [],
      password: "",
      confirmPassword: "",
    });

  const [confirmationData, setConfirmationData] =
    useState<ActivationConfirmationFormValues>({
      agreeCovenants: true,
      enableGpsTelemetry: true,
    });

  // TODO: wire to useActivateAccountMutation once the endpoint exists.
  // const [activateAccount] = useActivateAccountMutation();

  const handleFinalSubmit = async (
    values: ActivationConfirmationFormValues
  ) => {
    setConfirmationData(values);

    // const formData = new FormData();
    // formData.append(
    //   "data",
    //   JSON.stringify({
    //     ...personalData,
    //     ...unitData,
    //     password: identityData.password,
    //     confirmPassword: identityData.confirmPassword,
    //     agreeCovenants: values.agreeCovenants,
    //     enableGpsTelemetry: Boolean(values.enableGpsTelemetry),
    //   })
    // );
    // identityData.documents?.forEach((doc) => {
    //   formData.append("documents", doc.file);
    // });
    // const res = await tryCatchWrapper(
    //   activateAccount,
    //   { body: formData },
    //   { toastLoadingMessage: "Submitting activation request..." }
    // );
    // if (res?.success) {
    //   setFlowStep("verify");
    // }

    setFlowStep("verify");
  };

  if (flowStep === "verify") {
    return (
      <AuthLayout>
        <VerifyNumberView
          email={personalData.email || "example@gmail.com"}
          onBack={() => setFlowStep(4)}
          onVerified={() => router("/account-pending")}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      headerSlot={
        <ActivationStepper
          currentStep={flowStep}
          onStepClick={(step) => setFlowStep(step)}
        />
      }
      cardTitle="Account Activation"
      cardDescription="Complete your details to activate your GeminiSecure Resident account."
      footerSlot={
        <p className="text-xs sm:text-sm text-[#8ea1be]">
          Already have an account?{" "}
          <Link
            to="/sign-in"
            className="font-semibold text-[#2563eb] hover:text-[#60a5fa] transition-colors"
          >
            Sign In
          </Link>
        </p>
      }
    >
      {flowStep === 1 && (
        <PersonalInfoStep
          defaultValues={personalData}
          onNext={(values) => {
            setPersonalData(values);
            setFlowStep(2);
          }}
        />
      )}

      {flowStep === 2 && (
        <UnitInfoStep
          communityName={personalData.communityName}
          defaultValues={unitData}
          onBack={() => setFlowStep(1)}
          onChangeCommunity={() => setFlowStep(1)}
          onNext={(values) => {
            setUnitData(values);
            setFlowStep(3);
          }}
        />
      )}

      {flowStep === 3 && (
        <IdentityVerificationStep
          defaultValues={identityData}
          onBack={() => setFlowStep(2)}
          onNext={(values) => {
            setIdentityData(values);
            setFlowStep(4);
          }}
        />
      )}

      {flowStep === 4 && (
        <ConfirmationStep
          summary={{
            fullName: `${personalData.firstName} ${personalData.lastName}`.trim(),
            role: personalData.role,
            communityName: personalData.communityName,
            phase: unitData.phase,
            lotNumber: unitData.lotNumber,
          }}
          defaultValues={confirmationData}
          onBack={() => setFlowStep(3)}
          onSubmit={handleFinalSubmit}
        />
      )}
    </AuthLayout>
  );
};

export default AccountActivation;
