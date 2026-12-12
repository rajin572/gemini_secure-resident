# Notifications — API Integration

**Status:** 🔶 Wired, checked against a stubbed backend, not tested on the live backend · **Last updated:** 2026-12-12
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Notifications` (9 requests)

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| Topbar bell badge | global (every `/admin/*` page) | `Components/Layout/Topbar.tsx` | get unread count | 🔶 |
| Notifications sheet (opens from the bell) | global | `Components/Layout/Notifications/NotificationsSheet.tsx`, `NotificationItemCard.tsx` | get all, get by type, get unread, mark read, mark unread, mark all read, delete single, delete all | 🔶 |

---

## 2. Endpoints

Paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`), with Bearer auth. None of these requests has a body. Hooks are in `redux/features/notification/notificationApi.ts`, and types are in `types/notification.type.ts`.

| Hook | Method & URL | Params | Response used |
|---|---|---|---|
| `useGetNotificationsQuery` | `GET /v1/notifications` | `per_page` | Laravel paginator `data` → `data[]`, `current_page`, `last_page` |
| `useGetNotificationsByTypeQuery` | `GET /v1/notifications/by-type` | `type` (`notice`\|`visitor`\|`amenity`\|`dues`\|`security`\|`unread`), `per_page` | `data.counts` (`all`, `unread`, `notices`, `visitors`, `amenities`, `dues`, `security`) + `data.notifications` (paginator) |
| `useGetUnreadNotificationsQuery` | `GET /v1/notifications/unread` | `per_page` | paginator |
| `useGetUnreadNotificationCountQuery` | `GET /v1/notifications/count` | — | `data.unread_count`, which can be a string such as `"9+"` |
| `useMarkNotificationReadMutation` | `POST /v1/notifications/{id}/read` | — | `success`, `message` |
| `useMarkNotificationUnreadMutation` | `POST /v1/notifications/{id}/unread` | — | `success`, `message` |
| `useMarkAllNotificationsReadMutation` | `POST /v1/notifications/mark-all-read` | — | `success`, `message` |
| `useDeleteNotificationMutation` | `DELETE /v1/notifications/{id}` | — | `success`, `message` |
| `useDeleteAllNotificationsMutation` | `DELETE /v1/notifications` ⚠️ **unconfirmed URL** | — | `success`, `message` |

A notification's `id` is a UUID string. The display fields are inside `data`: `data.title`, `data.body`, `data.type` (`notice`, `emergency`, `maintenance`, `dues`, …), and `data.data` (reference ids such as `maintenance_id`). `read_at === null` means unread.

Cache tag: `notification`. Every query provides it and every mutation invalidates it, so the sheet, the tab counts and the bell badge all refresh after any action.

---

## 3. How each flow works

- **Bell badge**: `GET /count` runs on load and every 60 s (`pollingInterval`). It shows `unread_count` as given (for example `9+`), and is hidden when the count is `0`.
- **Opening the sheet**: two requests are sent.
  - `by-type?type=unread&per_page=1` gets the tab counts and the "N unread updates" subtitle.
  - The list for the active tab.

  Queries are skipped while the sheet is closed.
- **Tabs**:
  - All → `GET /notifications`
  - Unread → `GET /notifications/unread`
  - Notices / Visitors / Amenities / Dues / Security → `GET /notifications/by-type?type=…`. A type tab's own response also supplies the counts, so it sends only one request.
- **Load more**: shown when `current_page < last_page`. It raises `per_page` by 10 and refetches, so there's no page merging. It resets to 10 when the tab changes.
- **Clicking a notification**: if it's unread, it's marked as read silently (no toast). Then:
  - `notice` → `/admin/community?tab=notices`
  - `amenity` → `/admin/community?tab=amenities`
  - `maintenance` → `/admin/maintenance/{maintenance_id}`
  - `dues` → `/admin/dues`
  - `visitor` → `/admin/visitors`

  The sheet closes when it navigates. Other types (for example `emergency`) only get marked as read.
- **Item ⋮ menu** (shown on hover on desktop, always visible on mobile): Mark as read / Mark as unread, and Delete. Each uses `tryCatchWrapper` with toasts.
- **Mark all read** (header): disabled when nothing is unread. When nothing is unread, the subtitle reads "You're all caught up".
- **Clear all** (bottom of the list, shown only when there are notifications): a `ConfirmModal` (light tone, delete icon), then the delete-all request.

---

## 4. Technical decisions

- Old placeholder `/resident/notifications` endpoints, the `IResidentNotification` / `TNotificationFilter` types and `notificationsDummyData.ts` were removed. The real endpoints live in their own `notificationApi.ts`, not in `dashboardApi.ts`.
- Counts come only from `by-type`, so the All and Unread tabs also send a `per_page=1` by-type request for the counts.
- The category label is `data.type` in upper case. Unknown types get a grey bell icon. `emergency` uses the red shield, the same as `security`.
- Time label: today → `h:mm A`, yesterday → `Yesterday`, older → `D MMM YYYY`.
- Two tabs were added beyond the design: Dues and Security. The backend returns counts for them, and the design's tab row is cut off at the right edge.

---

## 5. Design fixes done

The sheet was checked against `design-pic/2. Home/div.text-slate-900-1.png`: header, tab pills, NEW tag, unread row tint and icon colours are unchanged. The bell badge grows to fit `9+`. The new controls (⋮ menu, Load more, Clear all) are not in the design. They are hover-only or at the bottom, so the designed layout isn't changed.

---

## 6. Verification done

- `tsc -p tsconfig.app.json --noEmit` passes.
- **Checked in the browser against a stubbed backend** (Playwright, fake Resident JWT, sample data shaped like your responses, dev server on its own port). Confirmed, all with a Bearer header:
  - Load → `GET /v1/notifications/count`.
  - Open the sheet → `GET /v1/notifications/by-type?type=unread&per_page=1` + `GET /v1/notifications?per_page=10`.
  - Tabs → `…/by-type?type=notice&per_page=10` and `…/unread?per_page=10`.
  - Load more → `?per_page=20`.
  - Menu actions → `POST /v1/notifications/{id}/read`, `POST …/{id}/unread`, `DELETE /v1/notifications/{id}`. Each is followed by a refetch of count, counts and list.
  - Mark all read → `POST /v1/notifications/mark-all-read`. Then the subtitle reads "You're all caught up" and the button is disabled.
  - Clear all → the confirm modal, then `DELETE /v1/notifications`, then the "No notifications found." empty state.
  - Clicking an unread maintenance notification → `POST …/read` and navigates to `/admin/maintenance/1`.
  - A screenshot of the sheet matches the design.
- **Not tested on the live backend** (no test login). The delete-all URL is a guess (see below). The `9+` badge was not rendered in the test.

---

## 7. Open items / needed from you or the backend

- [ ] **Delete all URL**: no screenshot was given. It currently uses `DELETE /v1/notifications`. Please confirm, or send the Postman screenshot.
- [ ] Does `by-type` without `type` return everything? If it does, the All tab could use it and the extra counts request could be dropped.
- [ ] What does `data.data` contain for `visitor`, `amenity` and `security` notifications? With ids, clicks could open the exact visitor pass or booking. They currently open the list pages.
- [ ] Real-time: there is no socket event yet. The badge polls every 60 s.

---

## 8. Discussion log

- **2026-12-12** — User gave Postman screenshots and sample responses for get all (`GET /v1/notifications?per_page=10`), by type (`GET /v1/notifications/by-type?per_page=10&type=` notice/visitor/amenity/dues/security/unread), unread (`GET /v1/notifications/unread?per_page=10`), unread count (`GET /v1/notifications/count` → `"9+"`), mark single read/unread (`POST /v1/notifications/{id}/read|unread`), mark all read (`POST /v1/notifications/mark-all-read`) and delete single (`DELETE /v1/notifications/{id}`). Delete all was listed without a screenshot. Request: add all of them, with the URL, method and params.
