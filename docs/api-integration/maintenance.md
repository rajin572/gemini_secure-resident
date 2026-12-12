# Maintenance — API Integration

**Status:** 🔶 Wired, not live-tested · **Last updated:** 2026-12-12
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Maintenance` → `Resident` (add, get all) and `Maintenance` → get maintenance requests details

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| Maintenance list | `/admin/maintenance` | `pages/Maintenance/MaintenancePage.tsx` + `MaintenanceListCard.tsx`, `MaintenanceTable.tsx`, `MaintenanceStatsGrid.tsx` | get all maintenance requests | 🔶 |
| New Request | `/admin/maintenance/new` | `pages/Maintenance/NewMaintenanceRequestPage.tsx` + `MaintenanceRequestForm.tsx` | me (default location), add maintenance request | 🔶 |
| Ticket detail | `/admin/maintenance/:id` | `pages/Maintenance/MaintenanceDetailPage.tsx` + `TicketDetailHeader.tsx`, `TicketTimeline.tsx`, `TicketDetailActions.tsx` | maintenance details, me (community name) | 🔶 |

---

## 2. Endpoints

Paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`), Bearer auth, request bodies are **form-data**. Hooks are in `redux/features/maintenance/maintenanceApi.ts`, types in `types/maintenance.type.ts`, cache tag `maintenance`.

| Hook | Method & URL | Body / params | Response used |
|---|---|---|---|
| `useGetMaintenanceRequestsQuery` | `GET /v1/maintenance-requests` | `page`, `per_page` (10), `status` (`in_progress` \| `completed`, left out for "All"), `search` (left out when empty) | `data.counts.{pending, in_progress, completed}`, `data.requests.data[]`, `data.requests.total` |
| `useGetMaintenanceDetailsQuery` | `GET /v1/maintenance-requests/{id}` | — | `ticket_number`, `category`, `issue_title`, `location_details`, `status`, `description`, `logs[].{title, subtitle, occurred_at}`, `vendor.phone` |
| `useCreateMaintenanceRequestMutation` | `POST /v1/maintenance-requests` | `category`, `issue_title`, `description`, `priority` (`low` \| `medium` \| `high` \| `critical`), `location_details`, `attachments[]` (files, optional, up to 5) | `success`; `data.id` if returned |

The list is a Laravel paginator → `IPaginatedData<IMaintenanceRequest>`. List items have the same fields as the details response except `logs`.

---

## 3. How each flow works

- **List** → three stat cards (Pending, In Progress, Completed) come from `counts`. Each tab sends its `status` and resets to page 1. Search sends `search` (debounced by `ReuseSearchInput`, which also resets the page). Each row shows `ticket_number`, `issue_title`, then `category · location_details · created_at`. Clicking a row opens `/admin/maintenance/{id}`. Pagination appears only when `total > 10`. An empty result shows "No maintenance requests found."
- **New request** → Exact Location is pre-filled from `/auth/me` as `Lot {lot_number}, {street}, {phase}` (only while the field is still empty). Submit sends the form-data above. On success it goes to the new ticket's detail page if the response includes `data.id`, otherwise to the list. The list refetches through tag invalidation.
- **Detail** → an **Attachments** section (thumbnails) appears under the description when `attachments[]` is not empty; clicking one opens `AttachmentViewerModal` inside the site (image / video / PDF preview, previous/next, Download).
- **Detail** → header `ID: {ticket_number} · {category}`, then the title, then `{location_details} · {community name from /me}`. The timeline shows `logs` (title, subtitle, `occurred_at`) and is hidden when there are no logs. The topbar breadcrumb shows the real `ticket_number` (Topbar reads the same cached details query). It shows "Ticket Details" while loading.

---

## 4. Technical decisions

- Status and priority values are the backend's lowercase snake_case values (`in_progress`, `medium`, …). UI labels are in `maintenanceConstants.ts`. An unknown status falls back to the Pending badge instead of crashing.
- Search uses the backend's `search` param (from Postman), not the generic `searchTerm`/`searchParams` names in AGENTS.md.
- Detail route param changed from `:ticketCode` to `:id`, because the details endpoint takes the numeric id. `ticket_number` already includes the `#`.
- Logs have no actor name, so the design's "By: …" line was dropped. `subtitle` (e.g. "Reported by John (Resident)") carries that information.
- Removed: `maintenanceDummyData.ts`, the old fake `/maintenance*` endpoints, and the `markMaintenanceCompleted` mutation.

---

## 5. Design fixes done

- Design checked against `design-pic/6. Maintenance` (list, new request, detail). The layout is unchanged. Adjustments come from the data: no "By:" line in the timeline, and the location line uses the real community name.
- **Requires Action** stat card and tab removed (user request, 2026-12-12); the stat grid is now 3 columns. The "Requires Action" badge style is kept in case a row still has that status.
- Added a light empty state for the list and a "not found" state for the detail page.
- The submit button is disabled while the request is sending.

---

## 6. Verification done

- `tsc -b` and `vite build` pass.
- **Not live-tested.** The Chrome extension was not connected and the Playwright browser was locked by another session, so no request was inspected in DevTools. Request shapes were written from the Postman screenshots and the sample responses the user sent. Before marking this ✅: log in as a verified resident and check in Network that (a) the list sends `per_page`, `page`, `status` and `search` as above, (b) create sends multipart with `attachments[]`, and (c) the detail page calls `/v1/maintenance-requests/{id}`.

---

## 7. Open items / needed from you or the backend

- [ ] **Live check** of all three flows (see §6).
- [ ] **Create response**: does it return the new request's `id`? If it does, the form opens the new ticket. If not, it goes back to the list.
- [ ] **Categories** are a fixed list (`MAINTENANCE_CATEGORIES`). Confirm the backend accepts them, or provide a category API.
- [ ] **Dictate** button is UI-only.
- [ ] Topbar community "Phoenix Park Village 1" is still hard-coded app-wide (not part of this module).

---

## 8. Discussion log

- **2026-12-12** — User supplied Postman screenshots for add maintenance request (form-data: `category`, `issue_title`, `description`, `priority` low/medium/high/critical, `location_details`, `attachments[]`), get all maintenance requests (`per_page`, `status` in_progress/completed/requires_action/pending, `search`), and get maintenance request details (`/v1/maintenance-requests/{id}`), with sample responses for the list (empty and with one item) and details.
- User request: remove **Requires Action** (stat card and tab) from the Maintenance list.
- User request: every page that has attachments must open them in a modal inside the website → shared `Components/ui/CustomUi/AttachmentViewer/` (also used for vehicle images in Profile).
- **2026-12-12** — User reported the mic (dictate) button did nothing → `DictateButton` now uses the browser Web Speech API (`hooks/useSpeechToText.ts`, tries `en-JM`, falls back to `en-US`); final phrases are appended to the description field. Works in Chrome/Edge/Safari, not Firefox; needs mic permission and HTTPS/localhost. Also used by Community → Report Incident (`details`).
- **2026-12-12** — User rule: residents do not complete tickets, management does → the "Mark Completed" button on the ticket detail was replaced by a non-clickable status badge (`MaintenanceStatusTag`) that follows `ticket.status`. The "completed maintenance request" endpoint is not needed in the resident app.
- User rule: **Call Management** shows only when the ticket has a vendor (`vendor_id` or `vendor` set); hidden otherwise.
- User sample with a vendor: `vendor: { id, company_name, contact_person, phone }`. User rule: **Call Management dials `vendor.phone` only** (no static fallback); the button is hidden when there is no vendor or no phone. `MANAGEMENT_PHONE` removed.
