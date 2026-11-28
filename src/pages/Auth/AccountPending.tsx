import AuthLayout from "@/Components/Shared/AuthLayout";
import PendingVerificationView from "@/Components/Auth/AccountActivation/PendingVerificationView";

const AccountPending = () => {
  return (
    <AuthLayout>
      <PendingVerificationView />
    </AuthLayout>
  );
};

export default AccountPending;
