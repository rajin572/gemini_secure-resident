# API Integration Log

One file per module. A module's file is created (or updated) as soon as any of its pages is wired to the real backend.

| Module | File | Status |
|---|---|---|
| Auth | [auth.md](auth.md) | ✅ Done |
| Overview (Home) | [home.md](home.md) | 🔶 Recent Activity + Panic SOS wired, not live-tested |
| Visitors | [visitors.md](visitors.md) | 🔶 Wired, not live-tested |
| Dues | — | ⏳ Not started |
| Community | [community.md](community.md) | 🔶 Notices, E-Voting, Incidents, Meetings, Bylaws wired, stub-verified, not live-tested; Amenities skipped (still dummy) |
| Maintenance | [maintenance.md](maintenance.md) | 🔶 Wired, not live-tested |
| Profile | [profile.md](profile.md) | 🔶 Wired, not live-tested |
| Notifications | [notifications.md](notifications.md) | 🔶 Wired, stub-verified, not live-tested |

## What every module file contains

1. **Pages covered** — page, route, file, APIs used, status.
2. **Endpoints** — hook, method + URL, auth, body/params, response fields used.
3. **How each flow works** — step by step, including redirects and cookies/state.
4. **Technical decisions** — anything non-obvious and why.
5. **Design fixes done** — what was corrected against `design-pic/`.
6. **Verification done** — what was tested live, and what was not (and why).
7. **Open items / needed from you or the backend** — checklist.
8. **Discussion log** — dated notes of requests, decisions and rules from the user.
