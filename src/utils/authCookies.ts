import Cookies from "js-cookie";

export const RESIDENT_ROLE = "Resident";

export const TOKEN_UPDATED_EVENT = "gemini_secure_community_accessToken_updated";
export const ACCESS_TOKEN_KEY = "gemini_secure_community_accessToken";
export const REFRESH_TOKEN_KEY = "gemini_secure_community_refreshToken";
const REMEMBER_KEY = "gemini_secure_community_rememberMe";
export const FORGET_EMAIL_KEY = "gemini_secure_community_forgetEmail";
export const RESET_TOKEN_KEY = "gemini_secure_community_resetToken";

interface ITokenPair {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

export const getAccessToken = () => Cookies.get(ACCESS_TOKEN_KEY);
export const getRefreshToken = () => Cookies.get(REFRESH_TOKEN_KEY);

const notifyTokenChange = () =>
  window.dispatchEvent(new Event(TOKEN_UPDATED_EVENT));

// Without "remember me" the tokens are session cookies; a refresh keeps whichever mode the user picked at login.
export const setAuthTokens = (tokens: ITokenPair, remember?: boolean) => {
  const persist = remember ?? Cookies.get(REMEMBER_KEY) === "true";
  const options: Cookies.CookieAttributes = { path: "/", sameSite: "lax" };
  if (persist) options.expires = tokens.expires_in / 86400;

  Cookies.set(ACCESS_TOKEN_KEY, tokens.access_token, options);
  Cookies.set(REFRESH_TOKEN_KEY, tokens.refresh_token, options);
  Cookies.set(REMEMBER_KEY, String(persist), options);
  notifyTokenChange();
};

export const clearAuthTokens = () => {
  Cookies.remove(ACCESS_TOKEN_KEY, { path: "/" });
  Cookies.remove(REFRESH_TOKEN_KEY, { path: "/" });
  Cookies.remove(REMEMBER_KEY, { path: "/" });
  notifyTokenChange();
};

export const clearForgotPasswordState = () => {
  Cookies.remove(FORGET_EMAIL_KEY, { path: "/" });
  Cookies.remove(RESET_TOKEN_KEY, { path: "/" });
};

export const toFormData = (values: object) => {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== null) formData.append(key, String(value));
  });
  return formData;
};
