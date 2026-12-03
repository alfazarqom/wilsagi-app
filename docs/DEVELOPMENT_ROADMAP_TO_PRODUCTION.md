# WILSAGI — Development Roadmap to Production

**Project:** WILSAGI — Willie Salim Giveaway  
**Roadmap version:** 1.0.0  
**Status:** Planning document only — execution has not started  
**Target:** Production-ready responsive web application and Progressive Web App (PWA)

---

## 1. Project baseline

The following decisions are the approved starting point for implementation:

| Area | Decision |
|---|---|
| Frontend | Static HTML5, CSS3, Vanilla JavaScript |
| Application | Responsive website with progressive PWA capabilities |
| Backend | Supabase Edge Functions |
| Database | Supabase PostgreSQL |
| Authentication | Custom phone number + password |
| Supabase Auth | Not used |
| OTP | Not used |
| Password storage | Argon2id password hash, generated server-side |
| Session | Cryptographically random opaque token; store only its digest server-side |
| Session delivery | Secure HttpOnly cookie, with a verified same-site/custom-domain strategy |
| Roles | User and Admin; authorization enforced server-side |
| Giveaway draw | Manual selection by authorized Admin |
| Winner rules | Multiple wins are allowed, subject to campaign/prize rules |
| Participation | At most one participation per user per giveaway |
| Repository | `alfazarqom/wilsagi-app` |
| Working branch | `main` directly; no feature branches or pull requests |
| Production safety | Remote database changes and production deployment require explicit authorization |

Do not silently change these decisions. If implementation evidence reveals a material conflict, document the conflict and propose the smallest safe correction.

## 2. Current repository baseline

At the time this roadmap was saved, the repository was reported to contain:

```text
wilsagi-app/
├── index.html
├── style.css
└── script.js
```

This is a historical baseline from the preceding repository audit. Re-check the live `main` tree before starting work on a PC. This roadmap file is not an instruction to begin implementation automatically.

## 3. Roadmap phases

### Phase 0 — Repository and developer foundation

**Goal:** Make the repository maintainable and ready for local development.

Tasks:
- Inspect the current `main` tree and the contents of the three existing frontend files.
- Preserve working code; avoid unnecessary rewrites.
- Define a clear directory and file naming convention.
- Add `.gitignore` and a complete `README.md`.
- Document local development and deployment prerequisites.
- Add formatting, linting, HTML validation, and JavaScript syntax checks where useful.
- Add GitHub Actions CI for repeatable, non-secret-dependent checks.
- Document environment variable names without committing secret values.

Suggested structure (adapt to actual application needs; do not create empty folders without purpose):

```text
wilsagi-app/
├── index.html
├── pages/
├── assets/
│   ├── icons/
│   ├── images/
│   └── fonts/
├── css/
│   ├── variables.css
│   ├── layout.css
│   └── components.css
├── js/
│   ├── app.js
│   ├── components/
│   ├── services/
│   ├── device/
│   ├── pwa/
│   └── utils/
├── manifest.webmanifest
├── service-worker.js
├── offline.html
├── supabase/
│   ├── config.toml
│   ├── migrations/
│   └── functions/
├── tests/
├── .github/
│   └── workflows/
├── .gitignore
└── README.md
```

**Exit criteria:**
- The project runs locally using documented instructions.
- No frontend framework or bundler is introduced.
- CI validates the current code.
- No secrets, passwords, or tokens are committed.

### Phase 1 — UI/UX and frontend foundation

**Goal:** Build a complete, consistent, mobile-first interface before wiring live services.

Pages and states:
- Home / campaign discovery.
- Campaign listing and campaign detail.
- Prize information.
- Public winners.
- Register and login.
- User profile and participation history.
- Admin area.
- Loading, empty, error, offline, success, and confirmation states.

Tasks:
- Define design tokens, typography, spacing, colors, and responsive breakpoints.
- Build reusable Vanilla JavaScript UI modules where reuse is justified.
- Implement navigation, forms, cards, dialogs, notifications, and accessible controls.
- Validate keyboard navigation, semantic HTML, labels, focus states, and contrast.
- Keep public pages usable without login; protect user and Admin operations.

**Exit criteria:**
- All agreed pages and primary navigation work.
- Layout is usable on small mobile screens, tablets, and desktop.
- Forms provide client-side usability validation and server-side validation will remain authoritative.
- No broken internal links or uncaught frontend errors in tested flows.

### Phase 2 — PWA foundation

**Goal:** Make WILSAGI installable and resilient to temporary connectivity loss.

Tasks:
- Create `manifest.webmanifest` with application name, icons, theme colors, start URL, and display mode.
- Create correctly sized application and maskable icons.
- Register and version the service worker.
- Implement an offline fallback page.
- Define cache strategies by resource type.
- Add an explicit update lifecycle so users are not unexpectedly left on stale code.
- Cache only public application shell resources and explicitly approved public data.
- Never cache authenticated responses, private participant information, session responses, or administrative data in shared/public caches.

**Exit criteria:**
- Installability checks pass on supported browsers.
- Standalone launch works on target devices.
- Offline fallback works after a successful initial visit.
- A new service-worker version updates predictably.
- Private or authenticated data is not exposed through Cache Storage.

### Phase 3 — Mobile device capabilities

**Goal:** Use device features through supported browser APIs with clear user consent.

Capabilities, only where they support a real product requirement:
- Camera capture through `getUserMedia()`.
- Gallery and file selection through the File API and file input.
- Image preview, size/type validation, and upload.
- IndexedDB for suitable local application data and drafts.
- Geolocation only if a defined giveaway rule requires it.
- Web Share API, Clipboard API, and file download where supported.
- Notifications and Push API after the notification use case and server flow are defined.
- Feature detection, permission explanations, and graceful fallback.

Important limitations:
- Camera, geolocation, and many powerful APIs require HTTPS and explicit permission.
- A website cannot freely browse the device's entire storage; users select files or grant supported access.
- Browser support differs. Do not promise identical behavior on every Android browser or iOS version.
- Do not store passwords, raw session tokens, or sensitive personal data in localStorage or IndexedDB.
- Do not request permissions on page load; request them in context after a user action.

**Exit criteria:**
- Each enabled capability has a real use case and a fallback.
- Permission denial does not break the application.
- Upload validation and error handling work.
- Device testing is recorded for the agreed target browsers.

### Phase 4 — Database design and migration readiness

**Goal:** Finalize a secure, testable PostgreSQL schema before touching production data.

Initial core tables:
1. `wilsagi_users`
2. `wilsagi_sessions`
3. `wilsagi_giveaways`
4. `wilsagi_prizes`
5. `wilsagi_participants`
6. `wilsagi_winners`

Tasks:
- Re-derive the schema from the finalized business rules and actual API requirements.
- Define primary keys, foreign keys, check constraints, unique constraints, and indexes.
- Define timestamps and consistent status transitions.
- Define RLS policies and least-privilege access.
- Restrict participant personal information from public access.
- Ensure public campaign and winner visibility follows publication status.
- Ensure one participation per user per giveaway.
- Permit multiple wins while preventing duplicate assignment of the same user/prize/campaign combination as specified by the final business rules.
- Make winner assignment transactional and concurrency-safe.
- Add audit history for administrative winner and campaign changes.
- Prepare deterministic development seed data.
- Test migrations against a disposable/local development database and verify clean installation and repeatability.

**Exit criteria:**
- Schema and business rules agree.
- Constraints enforce critical invariants at database level.
- RLS and grants are tested with anonymous, user, and Admin contexts.
- Migration succeeds on a clean development database.
- No migration has been applied to a shared or production project without explicit authorization.

### Phase 5 — Backend and custom authentication

**Goal:** Implement server-authoritative APIs and secure sessions.

Planned Edge Functions (names may be refined after API design):
- `wilsagi-auth`: registration, login, logout, and session validation.
- `wilsagi-public-data`: public campaign, campaign detail, and published winners.
- `wilsagi-participation`: join giveaway and participation history.
- `wilsagi-admin`: campaign, prize, participant eligibility, and winner administration.

Tasks:
- Define request/response contracts and consistent error formats.
- Validate and normalize phone numbers.
- Hash passwords with Argon2id on the server; never log or persist plaintext passwords.
- Generate high-entropy opaque session tokens; store only token digests.
- Set, rotate, expire, and revoke sessions safely.
- Enforce role checks on the server for every Admin operation.
- Add rate limiting and abuse protections for login and registration.
- Validate all input on the server.
- Keep service-role credentials and other secrets exclusively server-side.
- Configure CORS narrowly for the production frontend origin.
- Decide and test the cookie domain and SameSite behavior.

**Critical architecture checkpoint:** A frontend hosted on one site and Supabase Functions on another may encounter third-party-cookie restrictions. Before depending on cookie authentication, test the actual target browsers. Prefer a same-site custom API domain or reverse-proxy arrangement where feasible. Do not treat a successful local test as proof of production cookie compatibility.

**Exit criteria:**
- Registration, login, session validation, logout, expiry, and revocation work.
- User sessions cannot access Admin operations.
- Admin authorization is verified server-side, not trusted from frontend state.
- Rate limiting, validation, and error handling are tested.
- No secrets are exposed in frontend assets or repository history.

### Phase 6 — Giveaway business features

**Goal:** Deliver the complete public, user, and Admin workflows.

Public:
- Browse active and published campaigns.
- View campaign rules, period, prizes, and details.
- View winners only when results are published.

User:
- Register and log in.
- Join an eligible giveaway.
- View participation status and history.
- View published wins.
- Update permitted profile fields.

Admin:
- Create, edit, publish, close, and archive campaigns according to defined states.
- Create and manage prizes and quotas.
- Review eligible participants.
- Select winners manually.
- Confirm, publish, or cancel winner assignments under explicit business rules.
- Review an audit trail of administrative actions.

Business invariants:
- A user can participate only once in a given giveaway.
- Multiple wins are allowed; do not add a one-win-per-campaign restriction.
- Only eligible participants can be selected.
- Prize quota cannot be exceeded, including under concurrent requests.
- Only authorized Admins can perform administrative operations.
- Public winner data is exposed only after publication.
- Changes to winner assignments are auditable.

**Exit criteria:**
- End-to-end public, user, and Admin workflows pass.
- Duplicate participation and invalid winner assignments are rejected server-side.
- Multiple-win behavior is covered by automated tests.
- Prize quotas remain correct under concurrent assignment attempts.
- Audit records are complete for sensitive Admin actions.

### Phase 7 — Quality assurance and security

**Goal:** Verify the whole application before production preparation.

Testing:
- HTML and accessibility validation.
- JavaScript linting and syntax checks.
- Unit and integration tests.
- API contract tests.
- Database constraints and RLS tests.
- Authentication and authorization tests.
- PWA install, offline, and update tests.
- Camera and file permission tests.
- Responsive and cross-browser tests.
- End-to-end public, user, and Admin flows.
- Performance and basic security testing.

Required negative scenarios:
- Anonymous visitor attempts to join a giveaway.
- User attempts to call an Admin endpoint.
- User submits duplicate participation.
- Admin attempts to select an ineligible participant.
- Concurrent winner assignments compete for the final prize slot.
- User attempts to read another participant's private data.
- Session expires while the app is open.
- Network is lost during a write operation.
- User denies camera or location permission.
- A stale service worker is active during a new release.

**Exit criteria:**
- No unresolved critical or high-severity defects.
- Main user journeys pass.
- Security and RLS tests pass.
- Target-device test results are documented.
- CI is green for the exact commit intended for release.

### Phase 8 — Production infrastructure preparation

**Goal:** Prepare isolated, recoverable production infrastructure.

Tasks:
- Select and configure static hosting and the production domain.
- Enable HTTPS.
- Establish separate development/staging and production Supabase environments.
- Configure Edge Function secrets securely.
- Verify CORS, cookie domain, and session behavior on the production domain.
- Review database backup and point-in-time recovery availability.
- Test a recovery procedure.
- Define monitoring and alerting for frontend, Edge Functions, and database.
- Define release and rollback procedures.
- Verify storage policies if image uploads are introduced.

**Exit criteria:**
- Production is isolated from development data.
- HTTPS and domain configuration are correct.
- Secrets are configured outside source control.
- Backup and recovery procedures are verified.
- Monitoring and rollback instructions are available.

### Phase 9 — Production release

**Goal:** Release a verified build to real users.

Release checklist:
- Confirm the exact commit and clean CI result.
- Review release notes and known limitations.
- Confirm database migration plan and backup.
- Obtain explicit authorization before applying production migrations.
- Apply approved migrations in the planned order.
- Deploy Edge Functions and verify their versions.
- Deploy the static frontend.
- Verify domain, HTTPS, CORS, cookies, and PWA manifest.
- Run production smoke tests for public, user, and Admin flows.
- Verify monitoring and error reporting.
- Keep a rollback path ready.

**Exit criteria:**
- Production website is accessible.
- Installation works on supported target devices.
- Authentication and authorization work on production domains.
- Campaign, participation, and manual winner workflows pass smoke tests.
- No critical production errors are observed during release verification.

### Phase 10 — Monitoring and maintenance

**Goal:** Operate the released application reliably.

Tasks:
- Monitor frontend errors, API failures, Edge Function logs, and database health.
- Review security advisories and dependencies.
- Verify backups regularly.
- Review performance and availability.
- Track user feedback and operational incidents.
- Maintain PWA cache/version compatibility.
- Schedule security and access reviews.
- Document incidents, root causes, and corrective actions.

**Exit criteria:**
- Alerts have an owner and response procedure.
- Backups are periodically verified.
- Production issues can be diagnosed from logs without exposing sensitive data.
- Maintenance and release procedures are documented.

## 4. Milestones

| Milestone | Included phases | Expected result |
|---|---|---|
| M0 — Foundation | 0 | Repository and local workflow ready |
| M1 — Frontend | 1 | Responsive application interface |
| M2 — PWA/mobile | 2–3 | Installable app and tested device capabilities |
| M3 — Database | 4 | Reviewed schema and tested migrations |
| M4 — Backend | 5 | Secure API and custom authentication |
| M5 — Product features | 6 | Public, user, and Admin giveaway workflows |
| M6 — Quality gate | 7 | QA and security acceptance |
| M7 — Infrastructure | 8 | Production environment ready |
| M8 — Launch | 9 | Verified production release |
| M9 — Operations | 10 | Monitoring and maintenance active |

Do not assign calendar dates until scope, available development time, infrastructure, and external dependencies are known. Track progress by deliverables and acceptance criteria, not optimistic estimates.

## 5. Definition of Done — Production

- [ ] Repository documentation and local setup are complete.
- [ ] Vanilla frontend is responsive and all agreed pages work.
- [ ] PWA installation and update lifecycle work on supported browsers.
- [ ] Offline behavior is correct and does not expose private data.
- [ ] Device APIs request permission contextually and have fallbacks.
- [ ] Database constraints, grants, and RLS are verified.
- [ ] Custom authentication and session lifecycle are secure.
- [ ] Server-side role authorization is enforced.
- [ ] Campaign and participation workflows work.
- [ ] Manual winner assignment and multiple-win rules are verified.
- [ ] Prize quotas and audit history are correct.
- [ ] CI, integration, and end-to-end tests pass.
- [ ] No unresolved critical/high security issues remain.
- [ ] Production secrets, HTTPS, domain, backups, and monitoring are configured.
- [ ] Production smoke tests pass and rollback instructions are available.

## 6. Execution rules for development on a PC

1. Start by reading this roadmap and the current `README.md`.
2. Inspect the live repository and current `main` before editing; this document's tree is only a recorded baseline.
3. Work directly on `main`, as requested. Do not create feature branches or pull requests.
4. Make focused commits with descriptive messages.
5. Run relevant checks locally before each commit.
6. Push to `main` and verify the resulting commit and GitHub Actions run.
7. Do not overwrite unrelated user changes.
8. Do not commit `.env`, service-role keys, passwords, access tokens, or production data.
9. Treat repository code changes separately from remote database changes and deployment.
10. Never apply a migration to an unidentified/shared/production database or deploy production services without explicit authorization.
11. Report actual files changed, commit SHA, test results, CI status, and any remaining blockers.
12. If a task cannot be completed safely due to missing access, secrets, or infrastructure, stop at that boundary and report the exact blocker.

---

**Final target:** A production-ready WILSAGI Vanilla JavaScript PWA backed by Supabase PostgreSQL and Edge Functions, with custom phone/password authentication, public and user giveaway workflows, Admin-managed manual winner selection, and multiple wins allowed.

**Important:** Saving this roadmap does not start any phase. Implementation begins only when the project owner starts the work from their PC or gives a separate implementation instruction.
