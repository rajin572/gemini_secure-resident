import AuthLayout from "@/Components/Shared/AuthLayout";
import ActivationSuccessView from "@/Components/Auth/AccountActivation/ActivationSuccessView";

const AccountActivated = () => {
  return (
    <AuthLayout>
      <ActivationSuccessView />
    </AuthLayout>
  );
};

export default AccountActivated;
