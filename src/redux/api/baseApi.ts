import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { tagTypesList } from "../tagTypes";
import { getBaseUrl } from "../../helpers/config/envConfig";
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  setAuthTokens,
} from "../../utils/authCookies";
import { IAuthApiResponse, IAuthTokenData } from "../../types";

const REFRESH_URL = "/v1/auth/refresh";

const baseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  prepareHeaders: (headers) => {
    headers.set("Accept", "application/json");
    const token = getAccessToken();
    if (token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

let refreshPromise: Promise<boolean> | null = null;

const refreshAccessToken = async (
  api: Parameters<BaseQueryFn>[1],
  extraOptions: object,
) => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  const result = await baseQuery(
    {
      url: REFRESH_URL,
      method: "POST",
      headers: { Authorization: `Bearer ${refreshToken}` },
    },
    api,
    extraOptions,
  );
  const data = (result.data as IAuthApiResponse<IAuthTokenData> | undefined)
    ?.data;
  if (!data?.access_token) return false;

  setAuthTokens(data);
  return true;
};

// Login and the forgot-password flow also answer 401 for bad credentials, so only retry requests that carried a session.
const baseQueryWithRefreshToken: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const hadSession = Boolean(getAccessToken());
  let result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === 401 && hadSession) {
    refreshPromise ??= refreshAccessToken(api, extraOptions).finally(() => {
      refreshPromise = null;
    });

    if (await refreshPromise) {
      result = await baseQuery(args, api, extraOptions);
    } else {
      clearAuthTokens();
      api.dispatch(baseApi.util.resetApiState());
      window.location.replace("/sign-in");
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithRefreshToken,
  endpoints: () => ({}),
  tagTypes: tagTypesList,
});
