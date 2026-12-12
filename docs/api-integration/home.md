# Home (Overview) — API Integration

**Status:** 🔶 Partly wired (Recent Activity + Panic SOS), checked against a stubbed backend, not tested on the live backend · **Last updated:** 2026-12-12
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Recent Activities` → get recent activities; `SOS` → trigger sos, update telemetry

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| Home → Recent Activity card | `/admin/overview` | `Components/Dashboard/Overview/RecentActivityCard.tsx` (fetches its own data) | get recent activities | 🔶 |
| Panic Alert modal (confirm + dispatched) | global; opened from the topbar, the sidebar, the Emergency & Help card and Quick Actions → Panic SOS | `Components/Layout/PanicAlert/PanicAlertModal.tsx` (via `context/PanicAlertContext.tsx`) | trigger sos, update telemetry, me | 🔶 |
| Rest of Home (header, dues, support, notice) | `/admin/overview` | `pages/Overview/Overview.tsx` | — still `DUMMY_RESIDENT_HOME_OVERVIEW` | ⏳ No API given yet |

Every Panic SOS button opens the same modal, so the trigger and telemetry flows work the same from every entry point.

---

## 2. Endpoints

Paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`), with Bearer auth. Bodies are **form-data**. Types are in `types/home.type.ts`.

| Hook | File | Method & URL | Body / params | Response used |
|---|---|---|---|---|
| `useGetRecentActivitiesQuery` | `redux/features/home/homeApi.ts` | `GET /v1/recent-activities` | `per_page=10` | `data.data[]` → `category`, `title`, `subtitle`, `reference_id`, `created_at` |
| `useTriggerPanicAlertMutation` | `redux/features/panicAlert/panicAlertApi.ts` | `POST /v1/panic-alerts/trigger` | `latitude`, `longitude` (left out if no location is available), `is_audio_streaming=1` (required) | `data.alert` (`id`, `lot_number`, `latitude`, `longitude`, `is_audio_streaming`, `is_audio_muted`). `data.agora` is typed but not used yet |
| `useUpdatePanicTelemetryMutation` | same | `POST /v1/panic-alerts/{id}/telemetry` | `_method=PUT`, `latitude`, `longitude`, `is_audio_muted` (0/1), `is_audio_streaming` (0/1) | the full alert (`responding_officer`, `patrol_unit`, `patrol_phone`, `eta_minutes`, `is_audio_muted`, …) |

Cache tag: `recentActivity`. Trigger invalidates it, so Home's list refetches after an SOS.

---

## 3. How each flow works

- **Recent Activity**: the card loads 10 items (spinner while loading; "No recent activity yet." when empty). Day label: Today / Yesterday / `D MMM YYYY`, and the time is `h:mm A` (local time from the UTC `created_at`). Each category has its own icon, colour and link:
  - `visitor` → `/admin/visitors/{reference_id}/pass`
  - `maintenance` → `/admin/maintenance/{reference_id}`
  - `vehicle` → `/admin/profile/vehicles`
  - `household` → `/admin/profile/household`
  - `emergency` → red shield, not clickable (there's no SOS page)
  - any unknown category → grey bell, not clickable
- **Panic trigger**: the alert is sent when the hold button has been held for the Settings hold time (`getPanicHoldSeconds()`), **or** when the slider reaches 100%. It does this:
  1. Reads browser GPS, with its own 5 s cap so an unanswered permission prompt can't block the SOS.
  2. If GPS isn't available, falls back to the `latitude`/`longitude` from `/auth/me`. If those are missing too, it sends no coordinates.
  3. Sends the trigger.
  4. On success, shows the dispatched view built from `data.alert`. On failure, shows the error toast, puts the slider back to 0 and allows another try.
  
  A ref guard means only one trigger request is ever sent per attempt.
- **Dispatched view**:
  - Title: "Security Dispatched to Lot {lot_number}".
  - ETA: `eta_minutes`, or "ETA: pending".
  - Officer / Unit: `responding_officer` / `patrol_unit`, or "Awaiting assignment".
  - GPS: formatted `latitude`/`longitude`.
  - Resident / Lot: name from `/auth/me` · lot.
  - The community name in the texts comes from `/auth/me`.
- **Mute / Unmute**: sends telemetry with the new `is_audio_muted`, fresh coordinates, and `is_audio_streaming` unchanged from the current alert. The view then uses the returned alert. The button is disabled while the request is sending.
- **Call Responding Patrol**: dials `tel:{patrol_phone}` if the alert has one. If not, it shows an info toast.
- **Cancel Alert**: no cancel API has been given yet. It shows an info toast that the alert is still active, then closes the modal.

---

## 4. Technical decisions

- The invented endpoints `/resident/panic-alert` (POST/DELETE) and their types (`IPanicAlertDispatchData`, `IPanicAlertTriggerRequest`, `IPanicAlertResponse`) were removed from `dashboardApi.ts` / `dashboard.type.ts`. `IHomeRecentActivityItem` and the dummy `recentActivity` were removed too.
- **Bug fixed:** the hold button also had `onClick={handleDispatchAlert}`. A short tap sent the alert, and a full hold sent it **twice** (once from the timer, once from the click on mouse-up). The `onClick` is gone. The slider trigger moved from ≥95% to 100%, as the user asked, and no longer fires again for every step past the threshold.
- The trigger body in the Postman screenshot was hidden (only the Params tab was showing). Sending `latitude`/`longitude` is an assumption based on the response fields and the telemetry body. See §7.
- `RecentActivityCard` fetches its own data, so `Overview.tsx` stays on its dummy data for the parts that still have no API.
- `getCurrentCoordinates` / `formatCoordinates` are in `utils/geolocation.ts`.

---

## 5. Design fixes done

- Compared with `design-pic/2. Home` (home + dispatched modal). The layout is unchanged. Recent Activity has new icons and colours for the real categories: emergency red, maintenance blue, vehicle amber, household purple, visitor green.
- The hard-coded "Lot 125" / "Phoenix Park" text in the modal now uses the real lot and community.

---

## 6. Verification done

- `tsc -b` passes.
- **Checked in the browser against a stubbed backend** (Playwright, fake Resident JWT, the user's sample responses, fixed geolocation). Confirmed:
  - `GET /api/v1/recent-activities?per_page=10` with a Bearer header. The rows render with the right links.
  - A short tap on the hold button sends **nothing**.
  - A full hold sends exactly **one** `POST /api/v1/panic-alerts/trigger`, multipart with `latitude=17.9564`, `longitude=-76.8789`. Recent activities then refetch.
  - Dragging the slider to 100% sends exactly one trigger.
  - Mute sends `POST /api/v1/panic-alerts/7/telemetry`, multipart with `_method=PUT, latitude, longitude, is_audio_muted=1, is_audio_streaming=1`. The button changes to Unmute.
  - Screenshots of the card and the dispatched/muted modal match the design.
- **Not tested on the live backend.** There is no test login, so the real backend's acceptance of the trigger body and its error handling (422 etc.) were not seen. The GPS-denied path was not exercised in the browser.

---

## 7. Open items / needed from you or the backend

- [ ] **Trigger body**: `is_audio_streaming` is required (backend 422, 2026-12-12). We send `1`, matching the Postman sample response (`true`), even though no audio is streamed yet. Confirm whether `0` is preferred until Agora is added, and whether `latitude`/`longitude` are correct.
- [ ] **Mute semantics**: should muting also send `is_audio_streaming=0`? It currently keeps the alert's streaming value and only toggles `is_audio_muted`.
- [ ] **Live audio (Agora)**: ⏸ deferred by the user (2026-12-12). The trigger returns `agora` (app id, channel, token), but no audio is captured or streamed. Mute/Unmute only updates telemetry.
- [ ] **Cancel SOS** (`PUT` in Postman): details are needed to wire Cancel Alert.
- [ ] **Live updates**: officer, unit and ETA only change when telemetry is sent. Is there a socket event, or should the app poll "sos details" / "get currently active SOS"?
- [ ] **Active alert on reload**: if the page is reloaded mid-SOS, the modal can't resume. "get currently active SOS" could fix this.
- [ ] **Periodic telemetry**: should location be sent on an interval while the alert is active? It is currently sent only on mute/unmute.
- [ ] Pagination / "View all" for recent activity. Only the first 10 are shown, and the design has no "more" control.
- [ ] API for the rest of Home (resident header, dues, support, notice).

---

## 8. Discussion log

- **2026-12-12** — User gave Postman screenshots and sample responses for get recent activities (`GET /v1/recent-activities?per_page=10`), trigger sos (`POST /v1/panic-alerts/trigger`) and update telemetry (`POST /v1/panic-alerts/{id}/telemetry`, form-data `_method=PUT`, `latitude`, `longitude`, `is_audio_muted`, `is_audio_streaming`). Rules: every Panic SOS button uses the same flow. The trigger API is called when the hold/slide reaches 100%. Mute calls update telemetry.
- **2026-12-12** — User decided: audio streaming (Agora) and related work are out of scope for now and will be done later.
- **2026-12-12** — Live test: the trigger failed with "The is audio streaming field is required." Added `is_audio_streaming=1` to the trigger body.
