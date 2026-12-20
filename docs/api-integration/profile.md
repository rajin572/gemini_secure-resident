# Profile — API Integration

**Status:** 🔶 Wired, not live-tested · **Last updated:** 2026-12-12
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Auth` (me, resident profile update), `Household`, `Vehicles`, `Emergency Contacts`, `FAQ`

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| My Profile | `/admin/profile` | `pages/Profile/ProfilePage.tsx` | me, household/vehicle/emergency-contact lists (totals only) | 🔶 |
| Edit Personal Information | `/admin/profile/edit` | `pages/Profile/EditProfilePage.tsx` + `PersonalInfoForm.tsx` | me, community-list, resident-profile-update, update avatar | 🔶 |
| Household Overview | `/admin/profile/household` | `HouseholdPage.tsx` + `HouseholdMembersList.tsx` | households list, delete | 🔶 |
| Add / Edit Household Member | `/admin/profile/household/add`, `/:memberId/edit` | `HouseholdMemberFormPage.tsx` + `FamilyMemberForm.tsx` | households create, details, update | 🔶 |
| My Vehicles | `/admin/profile/vehicles` | `VehiclesPage.tsx` + `VehiclesList.tsx` | vehicles list, delete | 🔶 |
| Add / Edit Vehicle | `/admin/profile/vehicles/add`, `/:vehicleId/edit` | `VehicleFormPage.tsx` + `VehicleForm.tsx` | vehicles create, details, update | 🔶 |
| Emergency Contacts | `/admin/profile/emergency-contacts` | `EmergencyContactsPage.tsx` + `EmergencyContactsList.tsx` | emergency-contacts list, delete | 🔶 |
| Add / Edit Emergency Contact | `/admin/profile/emergency-contacts/add`, `/:contactId/edit` | `EmergencyContactFormPage.tsx` + `EmergencyContactForm.tsx` | emergency-contacts create, details, update | 🔶 |
| Get Help | `/admin/profile/help` | `HelpPage.tsx` + `FaqSection.tsx` | faqs | 🔶 |
| Settings | `/admin/profile/settings` | `ProfileSettingsPage.tsx` + `ProfileSettingsForm.tsx` | none (by decision, see §8) | ✅ |

---

## 2. Endpoints

All paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`), Bearer auth, bodies are **form-data**. Hooks live in `redux/features/profile/profileApi.ts` (me + community-list come from `authApi.ts`); types in `types/profile.type.ts`.

| Hook | Method & URL | Body / params | Response used |
|---|---|---|---|
| `useGetMeQuery` (auth) | `GET /v1/auth/me` | — | names, email, phone, avatar, `role.name`, `resident.{id, community_id, community.name, resident_type, phase, lot_number, street}` |
| `useUpdateProfileMutation` | `POST /v1/auth/resident-profile-update` | `community_id`, `first_name`, `last_name`, `email` (unchanged), `phone`, `resident_type` (unchanged), `phase`, `lot_number`, `street` (unchanged) | `success`; invalidates `auth` → `/me` refetches |
| `useUpdateAvatarMutation` | `POST /v1/profile/avatar` | `avatar` (file) | `success`; invalidates `auth` |
| `useGetHouseholdListQuery` | `GET /v1/households` | `resident_id`, `page`, `per_page` | `data.data[]`, `data.total` |
| `useGetHouseholdDetailsQuery` | `GET /v1/households/{id}` | — | `household_type`, `user.{first_name, last_name, email, phone, avatar}` |
| `useCreateHouseholdMutation` | `POST /v1/households` | `first_name`, `last_name`, `email`, `phone`, `household_type`, `password`, `avatar` (file, optional) | `success` |
| `useUpdateHouseholdMutation` | `POST /v1/households/{id}` | `first_name`, `last_name`, `phone`, `household_type`, `_method=PUT`, `avatar` (optional) | `success` |
| `useDeleteHouseholdMutation` | `DELETE /v1/households/{id}` | — | `success` |
| `useGetVehicleListQuery` | `GET /v1/vehicles` | `resident_id`, `page`, `per_page` | `data.data[]`, `data.total` |
| `useGetVehicleDetailsQuery` | `GET /v1/vehicles/{id}` | — | all vehicle fields |
| `useCreateVehicleMutation` | `POST /v1/vehicles` | `license_plate`, `make_and_model`, `color`, `vehicle_type`, `attachment` (file, optional) | `success` |
| `useUpdateVehicleMutation` | `POST /v1/vehicles/{id}` | same + `_method=PUT` | `success` |
| `useDeleteVehicleMutation` | `DELETE /v1/vehicles/{id}` | — | `success` |
| `useGetEmergencyContactListQuery` | `GET /v1/emergency-contacts` | `resident_id`, `page`, `per_page` | `data.data[]`, `data.total` |
| `useGetEmergencyContactDetailsQuery` | `GET /v1/emergency-contacts/{id}` | — | all contact fields |
| `useCreateEmergencyContactMutation` | `POST /v1/emergency-contacts` | `first_name`, `last_name`, `phone_number`, `relationship`, `avatar` (optional) | `success` |
| `useUpdateEmergencyContactMutation` | `POST /v1/emergency-contacts/{id}` | same + `_method=PUT` | `success` |
| `useDeleteEmergencyContactMutation` | `DELETE /v1/emergency-contacts/{id}` | — | `success` |
| `useGetFaqsQuery` | `GET /v1/faqs` | — | `data[] {id, question, answer}` |

Lists are Laravel paginators (`current_page`, `data`, `last_page`, `per_page`, `total`, …) → `IPaginatedData<T>`.

---

## 3. How each flow works

- **resident_id** for every list comes from `/auth/me` → `resident.id` (`hooks/useResidentId.ts`); lists are skipped until it is known.
- **My Profile** → `/me` for the card; the three lists are called with `per_page=1` only to read `total` for the Quick Actions subtitles ("2 registered members"). Address = `Lot {lot_number}, {street}, {community.name}`.
- **Edit profile** → submit sends the full form-data body above → if a new photo was picked, `POST /v1/profile/avatar` runs next → both succeed → `/admin/profile`; `/me` refetches, so the sidebar user card updates too. If the photo upload fails the page stays open (the details are already saved).
- **Add/Edit** (household, vehicle, contact) → create = POST collection URL; edit = POST `{id}` with `_method=PUT` → success → back to the list. Lists refetch through tag invalidation (`familyMember`, `vehicle`, `emergencyContact`).
- **Delete** → ConfirmModal → DELETE → modal closes, list refetches.
- **Lists** → 10 per page; pagination appears only when `total > 10`.
- **Get Help** → FAQs fetched once; the search box filters them on the client (question + answer). The three call banners are static (`HELP_CONTACTS` in `profileConstants.ts`).
- **Settings** → no API. Panic hold duration is saved in `localStorage` (`utils/panicHoldSetting.ts`) and read by the Panic SOS modal ("Hold {x}s…" and the hold timer).

---

## 4. Technical decisions

- Profile reuses `useGetMeQuery` (same endpoint as Auth) instead of a separate "get profile" hook.
- Updates use POST + `_method=PUT` because Laravel does not parse multipart bodies on PUT.
- Backend placeholder images (`/default_avatar.png`, `/default_image.png`) are treated as "no image" (`getUploadedImageUrl`) so the design's initials / car icon show instead.
- Phase options = the selected community's `phases` from community-list; switching community clears a phase the new one lacks. The saved phase stays selectable while the resident keeps their own community.
- Saved values outside the fixed option lists (e.g. household type "Aunt", colour "grey") are appended to the dropdown (`withCurrentOption`) so editing never blanks them.
- Household/resident type names clashed with the admin-side `household.type.ts`, so these are `IResidentHouseholdMember` / `IGetResidentHouseholdListResponse` / `IGetResidentHouseholdDetailsResponse`.
- `PersonListCard` now takes a neutral `IPersonRow {id, name, relation, phone, avatarUrl}`; household and contact lists map API data into it.
- Removed: `profileDummyData.ts`, the old fake `/profile/*`, `/profile/settings`, `/help` endpoints, `appSettings` tag, and the settings/currency/biometric types.

---

## 5. Design fixes done

- Settings → Security & Authentication now has only **Emergency Panic Hold Duration** (Biometric Sign In and Display Currency removed, per the user). The duration description follows the selected value. Quick Actions "Settings" subtitle changed from "Currency: JMD · Face ID" to "Panic hold: {x}s".
- Empty lists show a light "No … yet." message instead of the table's dark-theme "No data available".
- Quick Actions subtitles are pluralised correctly ("1 registered member").
- Community Name on Edit Profile is now a dropdown (API needs `community_id`); Email is read-only (user rule: email stays unchanged).

---

- Vehicle images (list thumbnail, and the current image on Edit Vehicle) open in the in-site `AttachmentViewerModal` (2026-12-12).

---

## 6. Verification done

- `tsc -b` and `vite build` pass. (ESLint has no config file in this repo, so it was not run.)
- **Not live-tested.** In this session no browser automation was available (the Playwright browser was locked by another session; the Chrome extension was not connected) and no verified resident test account was at hand. Request shapes were written from the Postman screenshots only. Before calling this ✅: log in as a **verified** resident and check each request in DevTools → Network against §2, especially `resident_id` on lists and `_method=PUT` on updates.

---

## 7. Open items / needed from you or the backend

- [ ] **Live check** of all flows above (see §6).
- [ ] **Emergency contact email** — the design has "Email Address (Optional)" but the API has no email field, so it was removed. Add it back if the backend adds it.
- [ ] **Household edit** — update API takes no email/password, so in edit mode email is read-only and the password field is hidden.
- [ ] **Option lists** (household types, relationships, vehicle types/colours) are fixed lists in `profileConstants.ts`; confirm the backend accepts them or provide an enum/API.
- [ ] **Offline Resilience Simulator** (switch + Force Sync) is UI-only; no API.
- [ ] Help call banners are static text/phone numbers.

---

## 8. Discussion log

- **2026-12-12** — User supplied Postman screenshots + sample responses for: me (get profile), resident profile update, households (add/list/details/update/delete), vehicles (same five), emergency contacts (same five), get FAQs.
- User rule: on profile update **email stays unchanged**.
- User supplied Auth → "update avatar": `POST /v1/profile/avatar`, form-data `avatar` → "Change Photo" button restored on Edit Profile.
- User rule: **Settings needs no API**; Security & Authentication shows **only Emergency Panic Hold Duration** (design comment: "no need multiple option" on the extra rows).
- **2026-12-12** — User rule: attachments open in a modal inside the website on every page → vehicle images use `AttachmentThumbnails` / `AttachmentViewerModal`.
- **2026-12-12** — User asked for a "Relative" option in the Household Type dropdown → added to `FAMILY_RELATIONS` (before "Other"); Emergency Contact types reuse it.
- **2026-12-12** — User reported no way to remove a picked photo and a browser alert ("Maximum 1 files allowed") on re-pick → `PhotoUploadField` shows a Remove button once a photo is chosen (avatar falls back to the saved image/initials); shared `FileUpload` now replaces the file when `maxFiles=1` and shows a toast instead of `alert()` for multi-file limits.
