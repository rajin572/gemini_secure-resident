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
import {
  useGetCommunityListQuery,
  useResidentRegistrationMutation,
} from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";

type ActivationFlowStep = ActivationWizardStep | "verify";

const AccountActivation = () => {
  const router = useNavigate();
  const [flowStep, setFlowStep] = useState<ActivationFlowStep>(1);

  const [personalData, setPersonalData] =
    useState<ActivationPersonalFormValues>({
      communityId: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: "HomeOwner",
    });

  const [unitData, setUnitData] = useState<ActivationUnitFormValues>({
    phase: "",
    lotNumber: "",
    streetName: "",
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

  const { data: communityData, isLoading: isCommunityLoading } =
    useGetCommunityListQuery();
  const selectedCommunity = communityData?.data?.find(
    (community) => String(community.id) === personalData.communityId
  );
  const communityName = selectedCommunity?.name ?? "";
  // Phases come from the chosen community (community-list), not a fixed list.
  const phaseOptions = selectedCommunity?.phases ?? [];

  const [residentRegistration, { isLoading }] =
    useResidentRegistrationMutation();

  const handleFinalSubmit = async (
    values: ActivationConfirmationFormValues
  ) => {
    setConfirmationData(values);

    const formData = new FormData();
    formData.append("community_id", personalData.communityId);
    formData.append("first_name", personalData.firstName);
    formData.append("last_name", personalData.lastName);
    formData.append("email", personalData.email);
    formData.append("phone", personalData.phone);
    formData.append("resident_type", personalData.role);
    formData.append("phase", unitData.phase);
    formData.append("lot_number", unitData.lotNumber);
    formData.append("street", unitData.streetName);
    identityData.documents.forEach((doc) => {
      formData.append("identities[]", doc.file);
    });
    formData.append("password", identityData.password);
    formData.append("password_confirmation", identityData.confirmPassword);

    const res = await tryCatchWrapper(
      residentRegistration,
      { body: formData },
      { toastLoadingMessage: "Submitting activation request..." }
    );

    if (res?.meta?.action === "redirect_to_verification") {
      setFlowStep("verify");
    } else if (res?.meta?.action === "redirect_to_login") {
      router("/sign-in", { replace: true });
    }
  };

  if (flowStep === "verify") {
    return (
      <AuthLayout>
        <VerifyNumberView
          email={personalData.email}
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
            // A phase picked for another community is not valid any more.
            if (values.communityId !== personalData.communityId) {
              setUnitData((prev) => ({ ...prev, phase: "" }));
            }
            setPersonalData(values);
            setFlowStep(2);
          }}
        />
      )}

      {flowStep === 2 && (
        <UnitInfoStep
          communityName={communityName}
          phaseOptions={phaseOptions}
          isPhaseLoading={isCommunityLoading}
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
            communityName,
            phase: unitData.phase,
            lotNumber: unitData.lotNumber,
          }}
          defaultValues={confirmationData}
          onBack={() => setFlowStep(3)}
          onSubmit={handleFinalSubmit}
          isSubmitting={isLoading}
        />
      )}
    </AuthLayout>
  );
};

export default AccountActivation;
