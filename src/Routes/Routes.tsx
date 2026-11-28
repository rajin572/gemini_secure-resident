import {
  createBrowserRouter,
  RouteObject,
  useNavigate,
} from "react-router-dom";
import DashboardLayout from "@/Components/Layout/DashboardLayout";
import { routeGenerator } from "@/utils/routesGenerator";
import { adminDetailRoutes, adminRoutes } from "./admin.route";
import { useEffect } from "react";
import Loading from "@/Components/ui/CustomUi/Loading";
import SignIn from "@/pages/Auth/SignIn";
import ForgotPassword from "@/pages/Auth/ForgetPassword";
import OTPVerify from "@/pages/Auth/OtpPage";
import UpdatePassword from "@/pages/Auth/UpdatePassword";
import AccountActivation from "@/pages/Auth/AccountActivation";
import AccountPending from "@/pages/Auth/AccountPending";
import AccountActivated from "@/pages/Auth/AccountActivated";
import NotFound from "@/Components/ui/CustomUi/NotFound/NotFound";
// import useUserData from "@/hooks/useUserData";
import ProtectedRoute from "./ProtectedRoute";

// eslint-disable-next-line react-refresh/only-export-components
function AuthRedirect() {
  // const user = useUserData();
  const navigate = useNavigate();

  useEffect(() => {
    // if (user && user.role === "admin") {
    //   navigate(`/${user.role}/overview`, {
    //     replace: true,
    //   });
    // } else {
    //   navigate("/sign-in", { replace: true });
    // }
    navigate("/admin/overview", { replace: true });
  }, [navigate]);

  return <Loading />;
}

const router: RouteObject[] = [
  {
    path: "/",
    index: true,
    element: <AuthRedirect />,
  },
  {
    path: "/dashboard",
    index: true,
    element: <AuthRedirect />,
  },
  {
    path: "/admin/dashboard",
    index: true,
    element: <AuthRedirect />,
  },
  {
    path: "/overview",
    index: true,
    element: <AuthRedirect />,
  },
  {
    path: "/admin",
    index: true,
    element: <AuthRedirect />,
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute role="admin">
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [...routeGenerator(adminRoutes), ...adminDetailRoutes],
  },
  {
    path: "sign-in",
    element: <SignIn />,
  },
  {
    path: "account-activation",
    element: <AccountActivation />,
  },
  {
    path: "account-pending",
    element: <AccountPending />,
  },
  {
    path: "account-activated",
    element: <AccountActivated />,
  },
  {
    path: "forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "forgot-password/otp-verify",
    element: <OTPVerify />,
  },
  {
    path: "update-password",
    element: <UpdatePassword />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

const routes = createBrowserRouter(router);

export default routes;
