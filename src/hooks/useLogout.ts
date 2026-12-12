import { useNavigate } from "react-router-dom";
import { useLogoutMutation } from "@/redux/features/auth/authApi";
import { baseApi } from "@/redux/api/baseApi";
import { useAppDispatch } from "@/redux/hooks";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { clearAuthTokens } from "@/utils/authCookies";

const useLogout = () => {
  const [logout, { isLoading }] = useLogoutMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Local session is cleared even if the server call fails, so the user is never stuck signed in.
  const handleLogout = async () => {
    await tryCatchWrapper(logout, undefined, {
      toastLoadingMessage: "Signing out...",
    });
    clearAuthTokens();
    dispatch(baseApi.util.resetApiState());
    navigate("/sign-in", { replace: true });
  };

  return { handleLogout, isLoggingOut: isLoading };
};

export default useLogout;
