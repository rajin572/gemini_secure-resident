# Community — API Integration

**Status:** 🔶 Notices, E-Voting, Incidents, Meetings, Bylaws, Amenities wired (Amenities GETs live-verified; booking/cancel POSTs stub-verified) · **Last updated:** 2026-12-19
**Source of truth for endpoints:** Notices — the user's request on 2026-12-12 (responses pasted; screenshots not attached, so URL/params come from the response's paginator). E-Voting, Incidents, Meetings, Bylaws (Document Library) — Postman collection "Gemini Secure" (screenshots + responses in the requests).

Every Community tab now uses real data. Amenities was wired on 2026-12-19 from `api.md` + Postman screenshots ("Amenities" / "Amenity Bookings" / "Amenity Block" folders). `communityDummyData.ts`, the invented `communityApi.ts` and the amenity stock photos are deleted. Online payment is hidden for now (offline / pay-at-office only) until the client names the payment provider.

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| All Updates → "Official Notices" card (first 3) | `/admin/community` | `pages/Community/CommunityPage.tsx` + `AllUpdatesTab.tsx` | notice list (page 1) | 🔶 |
| Hub header "Notices" count + tab label `Notices (n)` | `/admin/community` | `CommunityPage.tsx`, `CommunityHubHeader.tsx`, `CommunityTabBar.tsx` | notice list `total` | 🔶 |
| Notices tab (card grid + pagination) | `/admin/community?tab=notices` | `Notices/NoticesTab.tsx` + `NoticeCard.tsx` | notice list | 🔶 |
| Notice detail (sub-screen of the tab) | same | `Notices/NoticeDetailView.tsx` | notice details | 🔶 |
| All Updates → E-Voting quick card + election banner; header "Ballot" count | `/admin/community` | `CommunityPage.tsx`, `AllUpdatesTab.tsx` | election list (page 1) | 🔶 |
| E-Voting → election list (new screen) | `/admin/community?tab=voting` | `Voting/VotingTab.tsx`, `ElectionListView.tsx`, `ElectionCard.tsx` | election list | 🔶 |
| E-Voting → election details | same (sub-screen) | `Voting/ElectionDetailView.tsx`, `ElectionPositionCard.tsx` (shared with the ballot) | election details | 🔶 |
| E-Voting → Apply for Nomination (modal) | same | `Voting/NominationModal.tsx`, `schemas/electionNomination.ts` | apply for nomination | 🔶 |
| E-Voting → ballot → review → confirmed | same | `ElectionBallotView.tsx`, `CandidateCard.tsx`, `ReviewVoteView.tsx`, `VoteConfirmedView.tsx` | election details, cast vote, me | 🔶 |
| E-Voting → results | same | `Voting/ElectionResultsView.tsx` | voting result | 🔶 |
| Incidents tab (stats, status tabs, search, list) | `/admin/community?tab=incidents` | `Incidents/IncidentsTab.tsx`, `IncidentStatsRow.tsx`, `IncidentList.tsx` | incident list | 🔶 |
| Incident detail + Mark Resolved | same (sub-screen) | `Incidents/IncidentDetailView.tsx` | incident details, completed incident | 🔶 |
| Report Incident | same (sub-screen) | `Incidents/ReportIncidentForm.tsx`, `schemas/community.ts` | add incident, me | 🔶 |
| Meetings tab (meeting pills + detail + RSVP) | `/admin/community?tab=meetings` | `Meetings/MeetingsTab.tsx`, `MeetingDetailCard.tsx`, `RsvpOptions.tsx` | meetings list, meeting details, confirm attendance | 🔶 |
| Bylaws tab | `/admin/community?tab=bylaws` | `Bylaws/BylawsTab.tsx` | document library list | 🔶 |
| All Updates → Incidents, Meetings, Bylaws cards + quick cards + header counts | `/admin/community` | `CommunityPage.tsx`, `AllUpdatesTab.tsx` | the three list endpoints (page 1) | 🔶 |
| Tab label `Amenities (n)` + sub-tab `My Bookings (n)` | `/admin/community?tab=amenities` | `CommunityPage.tsx`, `Amenities/AmenitiesTab.tsx` | my bookings `total` | ✅ GET live |
| Amenities grid | same | `Amenities/AmenitiesGridView.tsx`, `AmenityImage.tsx` | amenity list | ✅ GET live |
| Facility Detail (sub-screen) | same | `Amenities/AmenityDetailView.tsx` | amenity details (`date` = today) | ✅ GET live |
| Availability calendar (sub-screen) | same | `Amenities/AmenityAvailabilityView.tsx`, `useAmenityDayAvailability.ts` | calendar overview all, blocked dates, amenity details (`date` = picked day) | ✅ GET live |
| Book Schedule (sub-screen) | same | `Amenities/AmenityBookScheduleView.tsx`, `schemas/community.ts` | amenity details, calendar overview all, blocked dates, me | ✅ GET live |
| Payment → Reserve Slot · Pay at Office | same | `Amenities/AmenityPaymentView.tsx` | add amenity booking | 🔶 stub |
| My Bookings | same | `Amenities/MyBookingsView.tsx` | my bookings | 🔶 GET live (0 rows), rendering stub-checked |
| Booking Details + Cancel + Receipt + Office modal | same | `Amenities/AmenityBookingDetailView.tsx`, `amenityPassDownload.ts` | booking details, cancel amenity booking | 🔶 stub |
| QR Pass | same | `Amenities/AmenityQrPassView.tsx` | booking details `passes[]` | 🔶 stub |
| Calendar View (my bookings) | same | `Amenities/AmenityCalendarView.tsx` | calendar overview my, my bookings (`date`) | ✅ GET live |

---

## 2. Endpoints

Paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`), Bearer auth. Hooks are in `redux/features/notice/noticeApi.ts`, types in `types/notice.type.ts`, cache tag `notice`.

| Hook | Method & URL | Params | Response used |
|---|---|---|---|
| `useGetNoticesQuery` | `GET /v1/notices` | `community_id` (required — from `me` → `resident.community_id`; query skipped until known), `page`, `per_page` (9, `NOTICE_LIST_LIMIT`) | `data.data[]`, `data.total` (Laravel paginator → `IPaginatedData<INotice>`) |
| `useGetNoticeDetailsQuery` | `GET /v1/notices/{id}` | — | `notice_type`, `notice_title`, `is_important`, `description`, `affected_date`, `affected_start_time`, `affected_end_time`, `location`, `target_phases`, `reason`, `attachment`, `created_at` |

**E-Voting** — hooks in `redux/features/election/electionApi.ts`, types in `types/election.type.ts`, cache tag `election` (both mutations invalidate it, so list, details and results refetch).

| Hook | Method & URL | Body / params | Response used |
|---|---|---|---|
| `useGetElectionsQuery` | `GET /v1/resident-elections` | `page`, `per_page` (9, `ELECTION_LIST_LIMIT`) | `data.data[].{id, title, status, voting_starts_at, voting_ends_at, positions_count, candidates_count, has_resident_voted, is_result_published}`, `data.total` |
| `useGetElectionDetailsQuery` | `GET /v1/resident-elections/{id}` | — | `has_household_voted`, `election.{title, description, status, voting_*, positions_count, is_result_published}`, `ballot_positions[].{id, title, description, max_selections, candidates[].{id, name, lot_info, avatar, manifesto_points, bio}}` |
| `useApplyForNominationMutation` | `POST /v1/resident-elections/{id}/nominate` | form-data: `position_id`, `manifesto_points[]` (one entry per point), `bio` | `success` |
| `useCastElectionVoteMutation` | `POST /v1/resident-elections/{id}/vote` | form-data: `choices[i][position_id]`, `choices[i][candidate_ids][j]` (one `i` per position voted, one `j` per picked candidate) | `success` |
| `useGetElectionResultsQuery` | `GET /v1/resident-elections/{id}/results` | — (Postman's `per_page` is unchecked, so not sent) | `election.{title, status, voting_*}`, `overall_turnout.*`, `results_by_position[].candidates[].{rank, name, avatar, is_elected, votes_count, vote_percentage}`, `election_documents[].{title, file_path, file_size}` |

**Incidents** — `redux/features/incident/incidentApi.ts`, types `types/incident.type.ts`, tag `incident`.

| Hook | Method & URL | Body / params | Response used |
|---|---|---|---|
| `useGetIncidentsQuery` | `GET /v1/incident` | `page`, `per_page` (10), `status` (`pending` \| `in_progress` \| `completed`; left out for All), `search` (left out when empty) | `data.counts.{all, pending, in_progress, completed}`, `data.reports.data[]`, `data.reports.total` |
| `useGetIncidentDetailsQuery` | `GET /v1/incident/{id}` | — | same fields as a list item, plus `logs[]` if the backend sends them |
| `useCreateIncidentMutation` | `POST /v1/incident` | form-data: `classification`, `category` (`low` \| `medium` \| `high` \| `critical` — the priority), `details`, `location_details`, `attachments[]` (files, optional, up to 5) | `success`, `data.id` |
| `useResolveIncidentMutation` | `PUT /v1/incident/{id}/resolve` | **no body** (see §4) | `success` |

**Meetings** — `redux/features/meeting/meetingApi.ts`, types `types/meeting.type.ts`, tag `meeting`.

| Hook | Method & URL | Body / params | Response used |
|---|---|---|---|
| `useGetMeetingsQuery` | `GET /v1/meetings` | `community_id` (from `/auth/me` → `resident.community_id`, via `hooks/useCommunityId.ts`), `page`, `per_page` (10) | `data.data[].{id, meeting_title, meeting_classification, meeting_date, meeting_start, meeting_end, location, has_responded}`, `data.total` |
| `useGetMeetingDetailsQuery` | `GET /v1/meetings/{id}` | — | `meeting_title`, `meeting_classification`, `meeting_link`, date/time, `location`, `agenda[]`, `online_count`, `in_person_count`, `proxy_count`, `cancelled_count` |
| `useConfirmMeetingAttendanceMutation` | `POST /v1/meetings/{id}/confirm-attendance` | form-data: `status` (`online` \| `in_person` \| `proxy` \| `cancelled`) | `success` |

**Bylaws (Document Library)** — `redux/features/documentLibrary/documentLibraryApi.ts`, types `types/documentLibrary.type.ts`, tag `documentLibrary`.

| Hook | Method & URL | Body / params | Response used |
|---|---|---|---|
| `useGetDocumentLibraryQuery` | `GET /v1/document-library` | `community_id`, `page`, `per_page` (10) | `data.data[].{id, document_title, attachment, created_at}`, `data.total` |
| `useGetDocumentLibraryDetailsQuery` | `GET /v1/document-library/{id}` | — | defined as asked; not used by the UI yet because the list already has everything (`attachment`) |

The optional `search` param on meetings and document library is not sent: the design has no search there.

**Amenities** — `redux/features/amenity/amenityApi.ts`, types `types/amenity.type.ts`, tags `amenity` (amenity data) and `amenityBooking` (bookings, calendars, slot availability; both mutations invalidate it).

| Hook | Method & URL | Body / params | Response used |
|---|---|---|---|
| `useGetAmenitiesQuery` | `GET /v1/amenities` | `community_id` (from `/auth/me`), `page` 1, `per_page` 50, `status=active` (Postman also has `search`, `category`, `creator_id` — not sent, no UI) | `data.data[].{id, amenity_image, amenity_name, category, description, capacity, rental_fee, …}` |
| `useGetAmenityDetailsQuery` | `GET /v1/amenities/{id}` | `date` (`yyyy-MM-dd`) | all amenity fields + `available_booking_slots[].{slot_name, start_time, end_time, label, is_available}` |
| `useGetAmenityCalendarOverviewQuery` | `GET /v1/amenities/{id}/calendar-overview-all` | `month` (`yyyy-MM`) | `data.data[].{date, booked_slots, blocked_slots, available_slots, is_fully_booked, block_reason}` |
| `useGetAmenityBlockedDatesQuery` | `GET /v1/amenities/{id}/blocked-dates` | `month`, `per_page` 100 | `data.data[].{blocked_date, slot_name, reason}` |
| `useGetAmenityMyCalendarQuery` | `GET /v1/amenities/{id}/calendar-overview-my` | `month` | not used any more (Calendar View has no amenity picker; dots come from my-bookings) |
| `useGetMyAmenityBookingsQuery` | `GET /v1/my-bookings` | `page` 1, `per_page` 50; Calendar View adds `date` (`search` not sent) | booking rows with `amenity` + `passes`, `data.total` |
| `useGetAmenityBookingDetailsQuery` | `GET /v1/booking-details/{id}` | — | booking + `amenity.{amenity_name, office_payment_location, office_payment_hours}` + `passes[]` |
| `useCreateAmenityBookingMutation` | `POST /v1/amenity-bookings` | form-data: `amenity_id`, `booking_date`, `slot_name`, `start_time`, `end_time` (`HH:mm` from the slot), `attendees`, `lot_number` (`Lot {resident.lot_number}`), `event_title`, `payment_method=offline` + `offline_payment_type` (`cash` \| `bank_transfer` \| `cheque`, picked by the resident) + `payment_status=unpaid` — or `payment_method=free` + `payment_status=not_applicable` when the total is 0 — and `currency=jmd` (no `payment_intent_id` while online payment is hidden) | `success`, `data.id` if present |
| `useCancelAmenityBookingMutation` | `POST /v1/amenity-bookings/{id}` | no body | `success` |

---

## 3. How each flow works

**Amenities**
- **Grid** → price is `rental_fee` ("Free" when 0), plus `capacity`. Image label = `category` (else `amenity_type`).
- **Facility Detail** → details with today's `date`. No "Available" pill. Subtext = `operating_days · Standard {booking_duration}-hour slots · Bookings open up to {advance_booking_limit} days in advance`. Slots show Available/Booked from `is_available`. Provided On Site = `included_items_and_gear`, rules = `rules_and_bylaws`, footer = `cancellation_rules`. `pricing_type = "Direct Rental Charge"` → only the rental fee (no bond row anywhere, total = rental).
- **Availability** → month buttons from this month to the month of today + `advance_booking_limit`. Each month loads calendar-overview-all + blocked-dates. Day colours: green available, amber partially booked, red fully booked, grey blocked (reason as tooltip) — both clickable; only past / beyond the limit are disabled. Picking a day loads details with that `date`; Reserve Slot only on `is_available` slots whose start time has not passed ("Time Passed" otherwise; the backend keeps `is_available: true` for slots that already started today) → Book Schedule pre-filled with the date + slot.
- **Book Schedule** → the date picker disables only past days and days beyond the limit; slots show Booked / Blocked / Time Passed (loads the overview for the month on screen). Slots reload for the chosen date; booked ones are not clickable, and the first open slot is auto-picked. Attendees max = `capacity`. Lot Number = `Lot {resident.lot_number}`. Confirm → Payment (nothing is sent yet).
- **Payment** → only "Pay at Office" (online hidden). Shows `office_payment_location` / `office_payment_hours` (empty when null), pay-by = now + `pay_by_deadline_hours` (capped at the slot start). Reserve Slot → POST booking → opens the new booking's details if `data.id` comes back, else My Bookings.
- **My Bookings** → display status: `booking_status` cancelled/canceled/rejected → Cancelled, completed → Completed, `payment_status` unpaid → Payment Pending, else Upcoming. Filters are client-side. Code = `booking_reference`, else `#{id}`; pending shows "Pay at office".
- **Booking Details** → details by id (merged with the list row for `location` and booking duration, which the details' `amenity` lacks). Pending: pay-by (`payment_due_at`, else `created_at` + hold hours), office notice/modal, QR disabled. Otherwise: Download Passes (CSV of `passes[]`), View Payment Receipt (modal: `receipt_no`, amount, method, `paid_at` — only when `payment_status = paid`), Show QR Pass. Completed bookings show Download Passes / Show QR Pass disabled (user rule, 2026-12-20). The header has no Access Code block (user: not needed). Cancel Booking (Payment Pending only — confirmed bookings cannot be cancelled) → ConfirmModal → cancel POST → My Bookings.
- **QR Pass** → one QR per `passes[].pass_code` with Guest x of n arrows.
- **Calendar View** → no amenity dropdown (user rule, 2026-12-20): shows my bookings for **all** amenities. Dots come from the my-bookings list (`MY_BOOKINGS_ARGS`, non-cancelled `booking_date`s) because calendar-overview-my is per amenity; the right panel lists my bookings on the picked day (`my-bookings?date=`), cancelled hidden. Only days with my (non-cancelled) bookings are clickable; every other day is disabled (user rule, 2026-12-20). The picked day falls back to the first booked day of the month on screen; with none, the panel says "No bookings in {Month Year}."

- **Community page load** → `GET /v1/notices?community_id={id}&page=1&per_page=9` (without `community_id` the API returns 422 "The community id field is required."). The first 3 items fill the All Updates card; `total` is the header count and the tab label count.
- **Notices tab** → the same query (same args at page 1, so RTK Query serves it from cache / one request). Cards show `notice_type`, "Important" when `is_important`, `notice_title`, `description` (3 lines), and `created_at` as `7 Dec 2026, 02:40 PM`. Pagination appears only when `total > 9`. Empty → "No notices found."
- **Read Notice** (from the tab or from All Updates) → the detail view fetches `GET /v1/notices/{id}`. It shows a spinner while loading and "Notice not found." if the request fails.
  - Header: `Community Notice · {notice_type}`, title, `Published {created_at}`, Important badge.
  - Body: `description` (line breaks kept).
  - Meta box: Date = `affected_date` (`Tuesday, 8 Dec 2026`), Time = `affected_start_time – affected_end_time` (`12:39 AM – 5:39 PM`), Areas Affected = `location · target_phases`, Reason = `reason`. Missing values show `—`.
  - Attachment row (only when `attachment` is set) → opens `AttachmentViewerModal` inside the site (image / video / PDF preview, Download).
- **Back to Official Notices** returns to the grid; the list query was skipped while the detail was open and refetches on return.

**E-Voting**

- **Status rules (from the user):** `upcoming` → no action buttons. `nomination` → **Apply for Nomination**. `voting_open` → **Open Household Ballot** (hidden once `has_household_voted`; a green "ballot recorded" note shows instead). `voting_closed` → no buttons, an info note. `complete` (the API also sends `completed`; both are treated as complete) → **View Election Results**, only when `is_result_published` is true; otherwise a "results not published yet" note.
- **Tab** → election list (cards: status tag, title, voting period, timing note, positions/candidates count, "Voted" when `has_resident_voted`). Paginated when `total > 9`. "View Election" opens details.
- **Details** → navy header (`Community Election · {status}`, title, description), tiles (Voting Period + timing note, Positions + candidate count, Your Household voted/not + lot from `/auth/me`), a status-based info note, then the status button. Below the card, **Positions & Candidates** shows every position (title, description, "select up to N" when more than one) with read-only candidate cards (name, `Lot {lot_info}`, manifesto bullets, italic bio) — for every status, so residents can read the candidates before voting or nominating. Positions with no candidates say so. "Back to Elections" returns to the list.
- **Nomination** → modal with Position (select from `ballot_positions` — one position only, as the user said), Manifesto Points (add/remove rows, at least one), Bio. Zod-validated; sends the form-data above; closes on success.
- **Ballot** → one card per position. `max_selections` 1 → radio; more than 1 → checkboxes, with a toast when the limit is hit. Positions with no approved candidates show a note and are not required. "Review Household Ballot" needs at least one pick per position that has candidates. **Review** lists choices; **Confirm Vote** sends the vote, then the **confirmed** screen shows the time it was sent, voter name + lot and community from `/auth/me`.
- **Results** → status label from the API (`Election Completed`), turnout tiles + `summary_label`, "Elected Candidates" (`is_elected` across positions; hidden when none), then every position with ranked candidates (avatar, Elected tag, votes · %, bar), then documents that open in the in-site viewer.
- **All Updates** → the banner and the E-Voting quick card show the "featured" election: first `voting_open`, else `nomination`, `upcoming`, `voting_closed`, `complete`. Banner buttons: View Details + the status action (Vote Now / Apply for Nomination / View Results). Header "Ballot" count = number of `voting_open` elections on page 1. The header's lot pill now comes from `/auth/me`.

**Incidents**

- **Tab** → four stat cards from `counts` (All, Pending, In Progress, Completed), status tabs All / Pending / In Progress / Completed (each sends `status` and resets to page 1), a search box (debounced, sends `search`, resets the page), the list (`#id`, classification, `location_details · created_at`, details, status tag), pagination when `total > 10`.
- **Detail** → navy header `ID: #id · Priority: {category}`, classification as the title, location + time, status tag; details text; **Photo / Video Evidence** thumbnails (in-site viewer) when `attachments[]` is not empty; a timeline only if the backend sends `logs`. Buttons: **Call Security Desk** (`tel:` the gate desk number from `HELP_CONTACTS`), **Mark Resolved** (only while not completed) → `ConfirmModal` → resolve; **Close Incident View**.
- **Report** → classification pills (added "Street Lighting" from Postman), priority pills (sent as `category`), dictate + details, Exact Location pre-filled from `/auth/me` (`Lot {lot}, {street}, {phase}`), evidence upload. On success it opens the new incident's detail (if `data.id` comes back), and the list refetches.
- **All Updates** → first 3 incidents; quick card "N active" = `counts.in_progress`; header Incidents = `counts.all`.

**Meetings**

- **Tab** → one pill per meeting (`{classification} · {date}`), pagination when `total > 10`; the selected meeting (or the first) loads its details.
- **Detail** → header `{classification} · {RSVP label}` (RSVP Submitted / RSVP Pending / Meeting Ended from the list's `has_responded` and the date; after an RSVP in this session: `RSVP: {choice}`), title, `{weekday date} · {start – end} · {location}`. **Join Stream** opens `meeting_link` in a new tab (box hidden when there is no link). RSVP buttons show the live counts; clicking sends confirm-attendance, then the choice is highlighted and the counts refetch. RSVP is disabled for past meetings ("This meeting has ended"). Agenda list.
- **All Updates** → first 3 meetings (month/day box, RSVP label, title, classification · location); clicking opens that meeting in the tab. Quick card "N scheduled" and header Meetings = `total`.

**Bylaws**

- **Tab** → "{total} official documents published for {community name}", rows with title, file type (from the URL extension) and published date, **Preview** (in-site viewer with previous/next across the page) and **Download** (direct link to `attachment`). Pagination when `total > 10`.
- **All Updates** → first 4 documents as tiles that open the viewer; quick card and header Bylaws = `total`.

---

## 4. Technical decisions

- Notices got their own API file and cache tag (`noticeApi.ts`, `notice`) instead of the design-phase `communityApi.ts`, whose `/resident/community/*` URLs are still invented stubs.
- `per_page` = 9 so the 3-column grid fills evenly (backend default is 10).
- The detail view always fetches details by id, even though the list item has the same fields, so a deep link and a later "edit" on the backend both show fresh data.
- No search/filter params are sent: the design has no search or filter on Notices.
- The design's "By Community Admin" author line was dropped — the API only returns `created_by` (an id). The design's greeting/closing paragraphs were dummy text; the API has a single `description`.
- The design's file size line ("324 KB · Click to download") became "Click to view": the API gives no size, and attachments open in the in-site viewer (AGENTS.md §2.6).
- Removed: `ICommunityNoticeItem`, `DUMMY_NOTICES`, and `notices` from the `getCommunityHubOverview` stub type.
- The hub header's Notices count overrides the dummy summary with the real `total`; the other header counts are still dummy.
- **E-Voting design update (user allowed design changes for consistency):** the old single dummy election became a list → details flow. New screens follow the existing card/navy-header styles. The design's "Election Type" tile became "Your Household" (real data); dummy-only texts (AGM date, ledger wording, fixed Lot 125) were replaced with real data or neutral text. The confirmed screen's "View Election Results" became "Back to Elections" because results only exist once the election is complete.
- Voting dates arrive as UTC midnight (`2026-12-14T00:00:00Z`) but mean calendar days, so only the date part is formatted — a resident in Jamaica (UTC-5) would otherwise see the day before.
- Unknown status strings fall back to `upcoming` (no buttons), the safest choice.
- `vote_receipt` is typed loosely (`Record<string, unknown> | null`) and not shown — its shape is unknown (only `null` was seen).
- Removed: `IElectionSummary`, `IElectionPosition`, the old `IElectionCandidate`, `ICastBallotRequest`, `DUMMY_ELECTION`, and the invented `castElectionBallot` stub in `communityApi.ts`.
- `DocumentTile` got an optional `url`; with it the tile opens the attachment viewer, without it (Meetings, still dummy) it keeps the toast.

- **Incidents, Meetings, Bylaws — data-driven changes:** Incident stats gained a **Pending** card and the filters became All / Pending / In Progress / Completed to match the backend statuses; a search box was added (Postman has `search`). The design's protocol box ("Assigned unit…") and "By …" timeline lines were dropped (no data). "Call Management" became **Call Security Desk** (the only management number in the app). Meeting documents section and "Hybrid broadcast" description text were replaced (no documents in the API; the box shows only when there is a `meeting_link`). Bylaw category/size/description lines became file type + published date.
- The incident list response sample was **empty**, and the details sample was a 404 (the screenshot URL has a typo: `a/v1/incident/1`). The item fields are therefore taken from the add-incident body (`classification`, `category`, `details`, `location_details`, `attachments`) plus `id`, `status`, `created_at`. `logs` is optional and only drawn if present.
- **Resolve sends no body.** The Postman "completed incident" body is a copy of the maintenance form (category, issue_title, priority…), which makes no sense for a resolve action. It is sent as a plain `PUT` (not `POST` + `_method`) as in the screenshot.
- Meetings details lack `has_responded`, so the detail merges the list item with the details response. The API does not say *which* RSVP the household chose, so no option is highlighted until the resident picks one in this session.
- `community_id` comes from `/auth/me`; meetings and bylaws queries wait for it (`skip` until known).
- `formatClockTime` / `formatTimeRange` were added to `utils/dateFormet.ts` and are now shared by Notices and Meetings.
- **Amenities:** online payment is hidden (user: offline only until the client names the provider), so the card list, Add Card modal, Generate QR and "Pay Online Now" were removed, along with `ISavedPaymentCard`, `TAmenityPaymentMode`, `addPaymentCardSchema`. `allow_online_payment` is typed but unused until online payment returns; `allow_pay_later` is ignored (every sample has `false`, but offline is the only method).
- **No day is disabled for being booked or blocked** (user rule, 2026-12-20) — only past days and days beyond the booking limit are. Day colours still hint Available / Partially Booked / Booked / Blocked (no strike-through). Slot state: a `blocked-dates` entry for that day whose `slot_name` matches the slot's name **or label** (the API sends the label, e.g. `"Afternoon (1:30 PM – 5:30 PM)"`; compared ignoring case/spacing/dash type), or with no `slot_name` (whole day) → **Blocked** — this wins over everything (user rule: blocked-dates data is always right); details `is_available: false` → **Booked**; start time already passed → **Time Passed**. Only open slots can be reserved. `blocked_date` is cut to `yyyy-MM-dd`.
- Postman body (2026-12-20): `payment_method` = `online` \| `offline` \| `free`; `offline_payment_type` = `cash` \| `bank_transfer` \| `cheque` (required when offline); `payment_status` = `unpaid` \| `paid` \| `refunded` \| `not_applicable`. The Payment screen has a Cash / Bank Transfer / Cheque picker (default Cash); free amenities send `free` / `not_applicable` and hide the picker.
- My Bookings loads `per_page` 50 and filters by status client-side (the API has no status param). The Community tab count and the sub-tab count share one cached request (`MY_BOOKINGS_ARGS`).
- Missing text fields fall back to an **empty string** (user rule, 2026-12-19) — no invented placeholder text (office location/hours, cancellation rules, operating hours, receipt fields, amenity name).
- `FormDatePicker` got optional `disabledDate` and `onMonthChange` props and now opens on the selected date's month (`defaultMonth`).
- Removed: `communityApi.ts` (invented `/resident/community/*` URLs), `communityDummyData.ts`, `amenityPaymentUtils.ts`, old `IAmenityItem`/`IAmenitySlot`/`IAmenityBooking`/`IBookAmenityRequest`, the six `amenity-*.jpg` stock photos.
- Removed: `ICommunityIncidentItem`, `ICommunityMeeting`, `ICommunityBylawDoc`, `ICreateCommunityIncidentRequest`, `IUpdateMeetingRsvpRequest`, the old `TIncidentStatus`/`TIncidentPriority`/`TRsvpChoice`, `DUMMY_INCIDENTS`, `DUMMY_MEETINGS`, `DUMMY_BYLAWS`, `DUMMY_COMMUNITY_SUMMARY`, and the invented incident/RSVP stubs in `communityApi.ts`.

---

## 5. Design fixes done

- Checked against `design-pic/5. Community` (notices grid and notice detail). Layout unchanged.
- Card title clamped to 2 lines and description to 3 so long backend text does not break the grid; long `notice_type` truncates.
- Added loading, empty and not-found states.
- **Amenities (2026-12-19, still dummy data):** all 11 Amenities screens restyled to the user's updated design: grid cards (no description clamp, buttons pinned to bottom), Facility Detail (896px card, grey footer), Availability (no weekday row, Aug/Oct switch really changes month via `Amenities/amenityCalendarUtils.ts`), Book Schedule, QR Pass (real `qrcode.react` QR of the access code), My Bookings (plain-text filters; "Payment Pending" filter only appears when such a booking exists), Calendar (dots from non-cancelled bookings, empty state instead of a fallback booking). Breadcrumbs: "Facility Detail", "My Bookings", "Calendar". Dummy booking 1 is now Upcoming `AMN-4920` (screens 6–9); the Payment Pending state comes from the Pay Later flow. Amenity photos are still local stock images, not the design's.
- **Amenities wired (2026-12-19):** design kept; changes driven by data/user notes: Facility Detail has no "Available" pill; Availability legend gained Partially Booked and Blocked; Payment shows only Pay at Office; Booking Details lost "Pay Online Now", gained a real receipt modal; QR Pass pages through guest passes; Calendar View gained an amenity dropdown. Loading/empty states added.

---

## 6. Verification done

- `tsc -p tsconfig.app.json --noEmit` passes.
- **Checked in the browser against a stubbed backend** (Playwright, fake Resident JWT, the exact sample responses from the request, dev server on its own port 5191):
  - Load `/admin/community` → `GET /v1/notices?page=1&per_page=9`; All Updates card, header count and tab label show 3.
  - Notices tab → grid of 3 cards (screenshot checked).
  - Read Notice → `GET /v1/notices/6` (Bearer header present); detail renders date, time, areas + phases, reason and the attachment row; the attachment opens the viewer modal.
  - Back → Read Notice on another card → `GET /v1/notices/2`.
- **E-Voting, same stub setup** (5 elections, one per status; sample details/results shaped like the pasted responses), all requests with a Bearer header:
  - Load → `GET /v1/resident-elections?page=1&per_page=9`; banner and quick card show the voting-open election, header Ballot = 1, lot pill = Lot 125.
  - Upcoming and Voting Closed details → no action buttons. Nomination → only Apply for Nomination. Completed + published → only View Election Results.
  - Nomination: empty submit shows "Position / Manifesto point / Bio is required"; filled submit → `POST /v1/resident-elections/3/nominate` with `position_id=3`, `manifesto_points[]=point one`, `manifesto_points[]=point two`, `bio=…`; modal closes, details refetch.
  - Vote: radio for the 1-seat position, checkboxes for the 2-seat one (third pick blocked with a toast) → review → `POST /v1/resident-elections/5/vote` with `choices[0][position_id]=2`, `choices[0][candidate_ids][0]=3`, `choices[1][position_id]=3`, `choices[1][candidate_ids][0]=5`, `choices[1][candidate_ids][1]=7` → confirmed screen; list and details refetch.
  - Results → `GET /v1/resident-elections/4/results`; turnout, elected list, ranked candidates and the document (opens in the viewer) render.
  - Screenshots of list, details, ballot, review, confirmed, nomination modal and results checked.
- **Incidents, Meetings, Bylaws, same stub setup** (3 incidents, 2 meetings — one upcoming with a link, one past — 2 documents), all with a Bearer header:
  - Load → `GET /v1/incident?page=1&per_page=10`, `GET /v1/meetings?community_id=1&page=1&per_page=10`, `GET /v1/document-library?community_id=1&page=1&per_page=10`; All Updates cards, quick cards and header counts (3 / 2 / 2) render.
  - Incidents: In Progress tab → `…&status=in_progress`; search "light" → `…&status=in_progress&search=light`; open → `GET /v1/incident/7`; Mark Resolved → confirm → `PUT /v1/incident/7/resolve` (no body), list/details refetch; Report Issue → location pre-filled "Lot 125, Palm Crescent, Phase 2" → `POST /v1/incident` with `classification=Street Lighting`, `category=high`, `details`, `location_details`, `attachments[]=pole.png` → opens `GET /v1/incident/8`.
  - Meetings: clicking the meeting on All Updates opens it (`GET /v1/meetings/9`); In Person → `POST /v1/meetings/9/confirm-attendance` with `status=in_person`, header shows "RSVP: In Person", counts refetch; Join Stream links to `meeting_link`; the past meeting has RSVP disabled, the "ended" note, and no Join Stream.
  - Bylaws: list renders; Preview opens the viewer on the right document ("Attachment 2 of 2"); Download links to `attachment`.
  - Screenshots of All Updates, incident list/detail/form, meeting detail and bylaws checked.
- **Amenities, live backend (2026-12-19, logged-in resident, real data):** `GET /v1/amenities?community_id=1&page=1&per_page=50&status=active` (4 amenities render), `GET /v1/amenities/1?date=2026-12-19` (Morning shows Booked), `GET /v1/amenities/1/calendar-overview-all?month=2026-12`, `GET /v1/amenities/1/blocked-dates?month=2026-12&per_page=100` (20 Dec greyed and disabled), `GET /v1/my-bookings?per_page=50&page=1`, `GET /v1/my-bookings?date=2026-12-19&per_page=50`, `GET /v1/amenities/4/calendar-overview-my?month=2026-12` — all 200. Schedule: Afternoon pre-selected from Availability, 25 attendees rejected (capacity 20).
  - **Stubbed in the page (no booking written to the shared backend):** Reserve → `POST /v1/amenity-bookings` with `amenity_id=1, booking_date=2026-12-19, slot_name=Afternoon Slot, start_time=13:30, end_time=17:30, attendees=10, lot_number=Lot 989, event_title=…, payment_method=offline, payment_status=unpaid, currency=jmd` → My Bookings. With the `api.md` sample bookings: list shows Payment Pending / Upcoming, details (pending + paid) render, QR pass pages through passes, Cancel → `POST /v1/amenity-bookings/1` (no body) → My Bookings.
  - **Not tested on amenities:** a real create/cancel response, a booking with `booking_reference`, the receipt modal with real data, CSV download.
- **Not tested:** the live backend (no test login), pagination with more than 9 notices or elections, a server error on vote/nominate (handled by `tryCatchWrapper`).

---

## 7. Open items / needed from you or the backend

- [ ] Confirm `GET /v1/notices` params from your screenshot — does it accept anything besides `page` / `per_page` (e.g. `search`, `notice_type`)? The screenshots were not attached.
- [ ] Author name for "By …" (only `created_by` id is returned).
- [ ] Attachment file size, if the design's size line should come back.
- [ ] Notification deep link: a `notice` notification currently opens the Notices tab only. If its `data` carries a notice id (e.g. `notice_id`), it can open the detail directly.
- [ ] Live network check with a verified resident account.
- [ ] Amenities: payment provider name for online payment (then restore the online option, `allow_online_payment` decides if it is enabled, and send `payment_intent_id`).
- [ ] Amenities: what does the `POST /v1/amenity-bookings` create response return (is `data.id` there)?
- [ ] Amenities: booking status values besides `pending` / `confirmed` (cancelled? completed? rejected?) and whether `booking_reference` will be filled (used as the access code).
- [ ] Amenities: `office_payment_location` / `office_payment_hours` are null on every amenity — fill them in the admin, otherwise those rows stay empty.
- [ ] Amenities: should a single blocked slot block the whole day (current rule) or only that slot? Should slots that already started today be bookable (the backend says `is_available: true`)?
- [ ] Amenities: Calendar View API is per amenity — is an "all my amenities" calendar endpoint planned? `booked_slots` shape in calendar-overview-my is unknown (always `[]`).
- [ ] E-Voting: confirm the status values. The user listed `complete`, the sample responses send `completed`; both work.
- [ ] E-Voting: is a pick required for **every** position, or exactly `max_selections` picks? The UI requires at least one per position that has candidates. `total_required_selections` is returned but its rule is unclear.
- [ ] E-Voting: `vote_receipt` shape, to show the real receipt (time, voter) instead of the client time.
- [ ] E-Voting: does the list/details tell the resident they have already applied for nomination? Today the Apply button stays visible and the backend must reject a second application.
- [ ] E-Voting: should results show when `status` is complete but `is_result_published` is false? The UI hides them.
- [ ] Incidents: a real list/details response with data (the sample list was empty, details 404'd). Field names are assumed from the add body; does the backend return a report number, `logs`, or an assigned officer?
- [ ] Incidents: confirm "completed incident" is meant for residents and needs **no body** (the Postman body is a copy of the maintenance form). Also: PUT with form-data is not parsed by Laravel — if a body is needed it should be `POST` + `_method=PUT`.
- [ ] Incidents: which `status` values exist besides pending / in_progress / completed?
- [ ] Meetings: the API should return the household's chosen RSVP (e.g. `my_status`) so it can be highlighted after a reload; today only `has_responded` exists, and only in the list.
- [ ] Meetings: can a resident change their RSVP after answering? The UI allows it.
- [ ] Bylaws: file size / category / description fields if the design's extra lines should come back.

---

## 8. Discussion log

- **2026-12-12** — User: the election screens were missing the position and candidate details from the design. Fixed: the details page now lists every position with full candidate cards (shared `ElectionPositionCard`, also used by the ballot); candidate cards follow the design (no avatar, `Lot …`, bullets, italic bio).
- **2026-12-12** — User: integrate **Incidents** (add incident, get all incident list, get incident details, completed incident), **Meetings** (get meetings list, get meeting details, confirm attendance) and **Bylaws** (get document library list + details), following the Postman screenshots for URL, method, body and params.

- **2026-12-12** — User: integrate **E-Voting** (Postman `Election → Resident`: get all elections list, get election details, apply for nomination, cast vote, get voting result). Design may change to keep the project consistent. Statuses: `upcoming, nomination, voting_open, voting_closed, complete`. Upcoming → no vote/nominate buttons. Nomination → Apply for Nomination button; a resident can apply for **one** position only. Voting open → cast vote. Complete → show voting results.
- **2026-12-12** — User asked to integrate Community APIs, **skipping Amenities for now**. First: Notices — get notice list and get notice details, with the list and details responses pasted. Screenshots for URL/method/params were referenced but not attached; used `GET /v1/notices` (`page`, `per_page`) and `GET /v1/notices/{id}` from the response's paginator `path`.
- **2026-12-19** — User sent 11 updated Amenities designs (grid, facility detail, availability, book schedule, payment online / pay later, booking details upcoming / pending, QR pass, my bookings, calendar) and asked to update the design. Done on dummy data; every screen checked in the browser against the attachments.
- **2026-12-19** — User: integrate every API in `api.md` (amenity list, details, calendar overview all, blocked dates, add booking, cancel booking, my bookings, booking details, calendar overview my) using the attached Postman screenshots. Rules: list shows `rental_fee` + `capacity`; no Available pill on details; Direct Rental Charge → only rental fee; "Standard N-hour slots" from `booking_duration`, "up to N days" from `advance_booking_limit`; slots clickable only when `is_available`, else Booked; blocked dates not selectable; online payment hidden for now (disabled when `allow_online_payment` is false), offline payment only until the client names the provider.
- **2026-12-19** — User: fallback data must be an empty string. Removed the invented office location/hours text, the cancellation-rules and operating-hours placeholders, the receipt "—" and the "Amenity" name fallback.
