import { useSyncExternalStore } from "react";
import { decodedToken } from "../utils/jwt";
import { getAccessToken, TOKEN_UPDATED_EVENT } from "../utils/authCookies";
import { IJwtPayload } from "../types";

const subscribe = (callback: () => void) => {
  window.addEventListener(TOKEN_UPDATED_EVENT, callback);
  return () => window.removeEventListener(TOKEN_UPDATED_EVENT, callback);
};

const getSnapshot = () => getAccessToken() ?? null;

const useUserData = (): IJwtPayload | null => {
  const token = useSyncExternalStore(subscribe, getSnapshot);

  if (!token) return null;
  try {
    return decodedToken(token) as IJwtPayload;
  } catch {
    return null;
  }
};

export default useUserData;
