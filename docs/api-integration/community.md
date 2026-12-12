# Community — API Integration

**Status:** 🔶 Notices, E-Voting, Incidents, Meetings, Bylaws wired, stub-verified, not live-tested · **Last updated:** 2026-12-12
**Source of truth for endpoints:** Notices — the user's request on 2026-12-12 (responses pasted; screenshots not attached, so URL/params come from the response's paginator). E-Voting, Incidents, Meetings, Bylaws (Document Library) — Postman collection "Gemini Secure" (screenshots + responses in the requests).

Amenities is skipped for now (user request) and is the only part still on dummy data (`communityDummyData.ts`: amenities, bookings, saved cards; the Amenities tab count). The hub header counts are all real now.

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

---

## 2. Endpoints

Paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`), Bearer auth. Hooks are in `redux/features/notice/noticeApi.ts`, types in `types/notice.type.ts`, cache tag `notice`.

| Hook | Method & URL | Params | Response used |
|---|---|---|---|
| `useGetNoticesQuery` | `GET /v1/notices` | `page`, `per_page` (9, `NOTICE_LIST_LIMIT`) | `data.data[]`, `data.total` (Laravel paginator → `IPaginatedData<INotice>`) |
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

---

## 3. How each flow works

- **Community page load** → `GET /v1/notices?page=1&per_page=9`. The first 3 items fill the All Updates card; `total` is the header count and the tab label count.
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
- Removed: `ICommunityIncidentItem`, `ICommunityMeeting`, `ICommunityBylawDoc`, `ICreateCommunityIncidentRequest`, `IUpdateMeetingRsvpRequest`, the old `TIncidentStatus`/`TIncidentPriority`/`TRsvpChoice`, `DUMMY_INCIDENTS`, `DUMMY_MEETINGS`, `DUMMY_BYLAWS`, `DUMMY_COMMUNITY_SUMMARY`, and the invented incident/RSVP stubs in `communityApi.ts`.

---

## 5. Design fixes done

- Checked against `design-pic/5. Community` (notices grid and notice detail). Layout unchanged.
- Card title clamped to 2 lines and description to 3 so long backend text does not break the grid; long `notice_type` truncates.
- Added loading, empty and not-found states.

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
- **Not tested:** the live backend (no test login), pagination with more than 9 notices or elections, a server error on vote/nominate (handled by `tryCatchWrapper`).

---

## 7. Open items / needed from you or the backend

- [ ] Confirm `GET /v1/notices` params from your screenshot — does it accept anything besides `page` / `per_page` (e.g. `search`, `notice_type`)? The screenshots were not attached.
- [ ] Author name for "By …" (only `created_by` id is returned).
- [ ] Attachment file size, if the design's size line should come back.
- [ ] Notification deep link: a `notice` notification currently opens the Notices tab only. If its `data` carries a notice id (e.g. `notice_id`), it can open the detail directly.
- [ ] Live network check with a verified resident account.
- [ ] Amenities, Incidents, Meetings, Bylaws, rest of the hub summary — still dummy.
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
