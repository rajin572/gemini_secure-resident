# Visitors — API Integration

**Status:** 🔶 Wired, not live-tested · **Last updated:** 2026-12-12
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Visitors` → `Resident` (add visitors, get visitors, get visitor details, cancel access pass, end visit)

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| Visitors list | `/admin/visitors` | `pages/Visitors/VisitorsPage.tsx` + `VisitorsHeroBanner`, `VisitorStatsGrid`, `VisitorListCard`, `VisitorTable`, `VisitorIdentityCell`, `VisitorRowActions` | get visitors, me (lot + community in the banner) | 🔶 |
| Add Visitor | `/admin/visitors/add` | `pages/Visitors/AddVisitorPage.tsx` + `AddVisitorForm`, `VisitorCategoryField`, `VisitorScheduleFields` | add visitors | 🔶 |
| QR Gate Pass | `/admin/visitors/:visitorId/pass` | `pages/Visitors/VisitorPassPage.tsx` + `VisitorPassHeader`, `VisitorQrPanel`, `VisitorPassDetails`, `VisitorPassActions` | get visitor details, cancel access pass | 🔶 |
| Track Visitor | `/admin/visitors/:visitorId/track` | `pages/Visitors/TrackVisitorPage.tsx` + `TrackVisitorHeader`, `VisitorTimeline`, `TrackVisitorActions` | get visitor details, end visit | 🔶 |

---

## 2. Endpoints

Paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`), with Bearer auth. Request bodies are **form-data**. Hooks are in `redux/features/visitor/visitorApi.ts`, types are in `types/residentVisitor.type.ts`, and the cache tag is `visitor`.

| Hook | Method & URL | Body / params | Response used |
|---|---|---|---|
| `useGetVisitorsQuery` | `GET /v1/visitors` | `page`, `per_page` (10), `tab` (`upcoming` \| `active` \| `history`; left out for "All Visitors"), `search` (left out when empty) | `data.counts.{expected, on_site, departed, expired, upcoming_tab, active_tab}`, `data.visitors.data[]`, `data.visitors.total` |
| `useGetVisitorDetailsQuery` | `GET /v1/visitors/{id}` | — | visitor fields + `checkpoints[]` + `community.name` |
| `useCreateVisitorMutation` | `POST /v1/visitors` | `category` (`guest` \| `delivery` \| `contractor` \| `taxi_ride` \| `family` \| `service`), `full_name`, `visit_date` (`YYYY-MM-DD`), `visit_time` (`HH:mm`), `end_date`, `end_time`, `phone`?, `vehicle_license_plate`?, `notes_for_guard`? | `success`; `data.id` if returned |
| `useCancelAccessPassMutation` | `POST /v1/visitors/{id}/cancel` | — (no body) | `success` |
| `useEndVisitMutation` | `POST /v1/visitors/{id}/end-visit` | — (no body) | `success` |

The list is a Laravel paginator → `IPaginatedData<IVisitor>`. List items have the same fields as the details response except `checkpoints` and `community`.

---

## 3. How each flow works

- **List** → the 4 stat cards use `counts.expected / on_site / departed / expired`. The tab counts are `Upcoming (upcoming_tab)` and `Active (active_tab)`. Choosing a tab sends `tab` and resets to page 1. Search sends `search` (debounced by `ReuseSearchInput`, which also resets the page). Each row shows the initials, `full_name · {category label}` and `pass_number`, then `vehicle_license_plate` (or "No vehicle") `· {date · start – end}`. Pass → `/admin/visitors/{id}/pass`. Track → `/admin/visitors/{id}/track`. Pagination appears only when `total > 10`. An empty result shows "No visitors found."
- **Banner** → `Manage and track your visitors · Lot {lot_number} | {community name}` from `/auth/me`.
- **Add** → submit sends the form-data above, with dates and times formatted from the pickers. On success it opens the new pass if the response includes `data.id`, otherwise it goes to the list. The list refetches through tag invalidation.
- **QR Gate Pass** → the QR code encodes `qr_token`. The number under "GATE PASSCODE" is `pass_code` (per the user). Details: Visitor Name `full_name`, Visitor Type (category label), Pass ID `pass_number` (already contains `#`), Vehicle (plate), Date & Time, Purpose = `notes_for_guard` (hidden when empty). Cancel Access Pass → confirm → `POST .../cancel` → back to the list.
- **Track** → header: `community.name`, `full_name`, `Pass: {pass_number} · {category} · {plate}`, status badge. The timeline shows `checkpoints[]` (title, subtitle, or `location_name` if subtitle is empty, and `occurred_at`). When the status is `on_site`, a "Currently on Premises / {current_location} / Active" row is added at the end, as in the design. End Visit → confirm → `POST .../end-visit` → back to the list.

---

## 4. Technical decisions

- Status values are the backend's lowercase values. `expected` shows as **Upcoming** (the design label), and `on_site` as **On-Site**. `cancelled` was added (red) because of the cancel endpoint. An unknown status shows its raw value on a grey badge instead of crashing (`getVisitorStatusMeta`).
- The Cancel Access Pass and End Visit buttons are hidden when the status is `departed`, `expired` or `cancelled` (`CLOSED_VISITOR_STATUSES`). Which statuses each action actually accepts is the backend's decision.
- Dates are shown from `visit_date`/`visit_time`/`end_date`/`end_time` (what the resident entered), not `starts_at`/`expires_at`. Those carry a `Z` suffix and would be shifted by the browser timezone. A visit that spans several days shows both dates.
- Checkpoint times show `hh:mm A` for today's events and `MMM D, hh:mm A` otherwise. This is because visits can span several days.
- Search, tab and page use the backend param names from Postman (`search`, `tab`, `per_page`), not the generic `searchTerm`/`searchParams` names in AGENTS.md.
- The API has no `subCategory`, `vehicleModel` or `purpose` fields, so the row shows only the category, the vehicle shows only the plate, and Purpose uses `notes_for_guard`.
- Track uses the details endpoint (it has `checkpoints`). The old invented `/visitors/{id}/tracking` endpoint and its types were removed.
- Removed: `visitorDummyData.ts`, the old `_id`/camelCase visitor types, `combineDateAndTime`, and the commented-out stubs/TODOs.

---

## 5. Design fixes done

- Checked against `design-pic/3. Visitors` (list, add, pass, track). The layout is unchanged. Changes come from the data only: the banner shows the real lot and community, and the row type line shows only the category (no sub-category in the API).
- Added an empty state for the list, "not found" states for the pass and track pages, and a "No checkpoints yet." message.
- The submit, cancel and end-visit buttons are disabled while their request is sending.

---

## 6. Verification done

- `tsc -b` and `vite build` pass.
- **Not live-tested.** The Chrome extension was not connected and no test login was available, so no request was inspected in DevTools. Request shapes come from the Postman screenshots and the sample responses the user sent. Before marking this ✅: log in as a verified resident and check in Network that (a) the list sends `page`, `per_page`, `tab` and `search` as above, (b) add sends multipart with the 9 fields, (c) pass/track call `/v1/visitors/{id}`, and (d) cancel and end-visit send `POST` with no body.

---

## 7. Open items / needed from you or the backend

- [ ] **Live check** of all flows (see §6).
- [ ] **Status list**: only `expired` appears in the samples. Confirm the full set (assumed `expected`, `on_site`, `departed`, `expired`, `cancelled`).
- [ ] **Create response**: does it return the new visitor's `id`? If it does, the form opens the new pass. If not, it goes back to the list.
- [ ] **Which statuses allow cancel / end visit**. The UI currently allows both on `expected` and `on_site`.
- [ ] **Avatar**: the API returns `avatar` (a default image). The design shows initials, so the avatar is not displayed.
- [ ] Postman also has **community visitor activities** (GET). It has not been wired, because no details were given.

---

## 8. Discussion log

- **2026-12-12** — User supplied Postman screenshots for add visitors (form-data: `category` guest/delivery/contractor/taxi_ride/family/service, `full_name`, `visit_date`, `visit_time`, `end_date`, `end_time`, `phone`, `vehicle_license_plate`, `notes_for_guard`), get visitors (`per_page`, `search`, `tab` active/history/upcoming), get visitor details (`/v1/visitors/{id}`), cancel access pass (`POST /v1/visitors/{id}/cancel`) and end visit (`POST /v1/visitors/{id}/end-visit`), with sample list and details responses. Rule: the number under the QR code is `pass_code`.
- **2026-12-12** — User asked for Save Image and Share QR Code to work → both build a PNG pass card in the browser (`visitorPassImage.ts`: name, visit window, QR from `qr_token`, gate passcode, pass number) from a hidden `QRCodeCanvas`. Save downloads `visitor-pass-<pass_number>.png`; Share uses the Web Share API with the image (falls back to sharing text, then to copying text to the clipboard). No API involved. Not browser-tested yet.
