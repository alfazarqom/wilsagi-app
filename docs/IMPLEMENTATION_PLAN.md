# Implementation Plan

## Phase 0 — Repository scaffold

- [x] Create initial README on main
- [x] Create feature branch feature/blueprint-v1
- [ ] Add app scaffold and project documentation
- [ ] Review branch diff and build/typecheck
- [ ] Open pull request for review

## Phase 1 — Database design and local validation

- Finalize profile-to-auth identity lifecycle
- Finalize RLS policies and grants
- Finalize draw transaction and audit rules
- Create versioned SQL migration
- Run local database tests and security review

## Phase 2 — Authentication and public experience

- Configure phone OTP provider
- Implement phone normalization and OTP flow
- Implement session lifecycle and profile bootstrap
- Implement public campaign and winner reads

## Phase 3 — Participation and administration

- Implement participation transaction
- Implement trusted admin authorization
- Implement campaign and prize management
- Implement atomic draw and winner publication

## Phase 4 — Verification and release

- Automated typecheck, build, and tests
- RLS and authorization tests
- End-to-end campaign lifecycle tests
- Explicit approval before remote database changes or deployment
