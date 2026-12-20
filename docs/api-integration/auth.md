# Auth — API Integration

**Status:** ✅ Done (live backend) · **Last updated:** 2026-12-12
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Auth`, `Communities`

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| Sign In | `/sign-in` | `pages/Auth/SignIn.tsx` | login | ✅ |
| Account Activation (4 steps) | `/account-activation` | `pages/Auth/AccountActivation.tsx` + `Components/Auth/AccountActivation/*Step.tsx` | community-list, resident-registration | ✅ |
| Verify your number (after registration) | inside `/account-activation` | `Components/Auth/AccountActivation/VerifyNumberView.tsx` | verify-otp (`verify_email`) | ✅ (Resend hidden, see §7) |
| Account Pending Verification | `/account-pending` | `Components/Auth/AccountActivation/PendingVerificationView.tsx` | me | ✅ |
| You're All Set | `/account-activated` | `Components/Auth/AccountActivation/ActivationSuccessView.tsx` | none | ✅ |
| Forgot Password | `/forgot-password` | `pages/Auth/ForgetPassword.tsx` | forgot-password | ✅ |
| Forgot OTP | `/forgot-password/otp-verify` | `pages/Auth/OtpPage.tsx` | verify-otp (`reset_password`), forgot-password (Resend) | ✅ |
| Set New Password | `/update-password` | `pages/Auth/UpdatePassword.tsx` | reset-password | ✅ |
| Sidebar user card + Sign out | all `/admin/*` | `Components/Shared/nav-user.tsx`, `app-sidebar.tsx` | me, logout | ✅ |
| Profile "Sign Out" button | `/admin/profile` | `Components/Dashboard/Profile/ProfileHeroBanner.tsx` | logout | ✅ |
| Route guard | `/admin/*` | `Routes/ProtectedRoute.tsx`, `Routes/Routes.tsx` | me | ✅ |
| Silent token refresh | every request | `redux/api/baseApi.ts` | refresh | ✅ |

---

## 2. Endpoints

All paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`). All bodies are **form-data**, except login, which goes as **JSON** (the server drops the connection on a form-data login). Hooks live in `redux/features/auth/authApi.ts`; types in `types/Auth.type.ts`.

| Hook | Method & URL | Auth | Body | Response used |
|---|---|---|---|---|
| `useLoginMutation` | `POST /v1/auth/login` | — | `email`, `password` | `data.access_token`, `data.refresh_token`, `data.expires_in`, `data.user.role.name` |
| `useGetCommunityListQuery` | `GET /v1/community-list` | — | — | `data[] {id, name, phases[], active_gatehouses[]}` (`active_gatehouses` not used yet) |
| `useResidentRegistrationMutation` | `POST /v1/auth/resident-registration` | — | `community_id`, `first_name`, `last_name`, `email`, `phone`, `resident_type` (`HomeOwner`\|`Tenant`), `phase`, `lot_number`, `street`, `identities[]` (files), `password`, `password_confirmation` | `meta.action` |
| `useVerifyOtpMutation` | `POST /v1/auth/verify-otp` | — | `email`, `otp`, `action` (`verify_email`\|`reset_password`) | `verify_email` → token pair; `reset_password` → `data.reset_token` |
| `useGetMeQuery` | `GET /v1/auth/me` | Bearer access | — | user + `resident.is_verified`, `resident.lot_number`, `resident.phase`, `avatar`, names |
| `useForgetPasswordMutation` | `POST /v1/auth/forgot-password` | — | `email` | `success` |
| `useResetPasswordMutation` | `POST /v1/auth/reset-password` | — | `email`, `password`, `password_confirmation`, `reset_token` | `success` |
| `useLogoutMutation` | `POST /v1/auth/logout` | Bearer access | — | — |
| `useChangePasswordMutation` | `POST /v1/auth/change-password` | Bearer access | `current_password`, `password`, `password_confirmation` | — (no UI yet) |
| (inside `baseApi`) | `POST /v1/auth/refresh` | Bearer **refresh** | — | new token pair |

Response envelope: `{ success, status_code, message, data?, meta? }`. Laravel validation errors come as `{ message, errors }` with HTTP 422.

---

## 3. How each flow works

**Login** → `tryCatchWrapper(login)` → reject if `user.role.name !== "Resident"` → `setAuthTokens(data, rememberMe)` → `navigate("/")` → `AuthRedirect` → `/admin/overview` → `ProtectedRoute` calls `/auth/me`; unverified resident is sent to `/account-pending`.

**Registration** → steps 1–4 collect data → final submit builds `FormData` → `meta.action === "redirect_to_verification"` opens "Verify your number"; `redirect_to_login` (409, already registered) goes to `/sign-in`.

**Email verification** → verify-otp with `action=verify_email` returns tokens → saved (persistent) → `/account-pending`.

**Pending verification** (rule given by the user) → page calls `/auth/me` on open; **Refresh Status** re-calls it; when `resident.is_verified` is `true` it moves to `/account-activated`. "Last Checked" shows the time of the last successful call. With no token it redirects to `/sign-in`.

**Forgot password** → forgot-password stores the email in cookie `gemini_secure_resident_forgetEmail` → OTP page sends verify-otp `action=reset_password`, stores `reset_token` in `gemini_secure_resident_resetToken` → Update Password sends reset-password → both cookies cleared → `/sign-in`. OTP / Update pages bounce to `/forgot-password` if their cookie is missing.

**Logout** (`hooks/useLogout.ts`) → POST logout → always clears cookies + RTK cache → `/sign-in`.

**Refresh** → any 401 on a request that carried an access token triggers one `POST /v1/auth/refresh` with the refresh token (shared promise, so parallel 401s refresh once) → retry. If refresh fails: clear cookies and go to `/sign-in`. Login/forgot 401s (wrong password) never trigger it.

---

## 4. Technical decisions

- `baseApi` now sends `Authorization: Bearer <token>` and `Accept: application/json` (the old custom `token` header did not work with this backend). AGENTS.md says not to modify `baseApi`; this change was required.
- Tokens are cookies managed only through `utils/authCookies.ts` (`setAuthTokens`, `clearAuthTokens`, `clearForgotPasswordState`, `toFormData`, `RESIDENT_ROLE`). Without "Remember me" they are session cookies; with it they last `expires_in` (14 days). Refresh keeps the mode chosen at login.
- `useUserData()` decodes the JWT (`sub`, `role`, `user_type`, `community_id`); display data (name, avatar, lot) comes from `/auth/me`, not the JWT.
- `tryCatchWrapper` failure result now also returns `status_code` and `meta`, so pages can react to `meta.action`.
- `IResidentInfo` (auth) is separate from the Profile module's `IResidentProfile` to avoid a name clash.
- Old fake endpoints (activation-status, activation-unit, activation-document, resend-email-otp, etc.) were deleted.

---

## 5. Design fixes done on these pages

- Back + Continue rows (activation steps 2–4): Continue overflowed the card → `flex-1 min-w-0` (shadcn `Button` is `shrink-0`).
- Removed "Enter Demo Portal (Lot 125)" from the hero footer.
- Hero logo replaced with the sidebar `BrandLogo`; old `gemini-secure-logo.jpg` deleted.
- Community Name and Phase are dropdowns sharing `authSelectTriggerClassName` / `authSelectContentClassName` (muted placeholder `#667a99`, dark menu).
- Phase options = the selected community's `phases` from community-list (no fixed list; user request, 2026-12-20). Changing the community in step 1 clears the phase. No phases → the dropdown is disabled with "No phases for this community".
- Proof of identity is now required (backend rejects without `identities`).
- Removed dummy fallbacks ("Phase 1", "Lot 125", "Orchid Way", OTP `482915`, "example@gmail.com", "Jhon Doe").

---

## 6. Verification done (live, in browser)

- Login → Bearer header on `/auth/me`, sidebar shows real name + "Lot 695 · Phase 2".
- Corrupted access token → 401 → refresh (with refresh token) → retry 200.
- Logout → 200, cookies cleared, `/sign-in`.
- Forgot (unknown email → 422 toast), verify-otp body (`email`, `otp`, `action=reset_password`), reset-password body — all match Postman.
- Registration body matches Postman field-for-field incl. `identities[]`; 409 → `/sign-in`; 422 without document → now blocked client-side.
- Unverified resident login → `/account-pending`; Refresh Status re-calls `/auth/me`; direct `/admin/overview` → bounced to pending.
- **Not live-tested:** verified → `/account-activated` transition (no way to approve an account from the frontend), successful reset with a real OTP (would email a real inbox).

---

## 7. Open items / needed from you or the backend

- [ ] **Registration OTP resend endpoint** — design shows "Resend" on "Verify your number"; hidden until an endpoint exists.
- [ ] **Change password UI** — hook exists, no screen in the app yet.
- [ ] **Sign-out on the pending page** — not in the design; add if wanted.
- [ ] Remaining Auth endpoints not wired: update avatar, delete avatar, update device token, update location, resident profile update, generate/verify QR code, check token.

---

## 8. Discussion log

- **2026-12-12** — Started integration with Auth. User supplied Postman screenshots + sample responses for login, registration, verify-otp, me, forgot, verify forgot OTP, reset, logout, refresh, change password.
- User rule: after verify-OTP keep the user on the pending page; check `resident.is_verified` from `/auth/me`; Refresh button re-calls the same API.
- No community API at first → temporarily sent `community_id = 1`; user then supplied `GET /v1/community-list` → Community Name became a dropdown.
- User asked: fix design issues on every page that gets integrated (without breaking the design); remove "Enter Demo Portal"; use the sidebar logo; Phase as dropdown; Phase options 1–5.
- User asked for this per-module integration doc as a standing rule.
- **2026-12-12** — User asked that cookie names use the `gemini_secure_resident_` prefix instead of `gemini_secure_community_`: accessToken, refreshToken, rememberMe, forgetEmail, resetToken, the token-updated event and the sidebar state cookie were renamed. `SocketProvider` now reads `ACCESS_TOKEN_KEY` instead of a hardcoded name. Existing logged-in sessions under the old names are not migrated, so users sign in once more.
