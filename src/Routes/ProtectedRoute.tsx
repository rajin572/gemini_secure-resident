import { Navigate } from "react-router-dom";
import useUserData from "../hooks/useUserData";
import { useGetMeQuery } from "../redux/features/auth/authApi";
import Loading from "../Components/ui/CustomUi/Loading";

interface ProtectedRouteProps {
  children: React.ReactNode;
  role: string;
}

function ProtectedRoute({ children, role }: ProtectedRouteProps) {
  const user = useUserData();
  const hasAccess = user?.role === role;
  const { data, isLoading } = useGetMeQuery(undefined, { skip: !hasAccess });

  if (!hasAccess) {
    return <Navigate to="/sign-in" replace />;
  }

  if (isLoading) {
    return <Loading />;
  }

  if (data?.data?.resident && !data.data.resident.is_verified) {
    return <Navigate to="/account-pending" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
