# WILSAGI — Product Requirements

- Project: WILSAGI
- Description: Willie Salim Giveaway
- Version: 1.0.0
- Status: Approved blueprint; initial scaffold with Supabase browser client configured

## Product objective

Provide a public-facing giveaway application where visitors can discover campaigns and published winners, registered users can participate in eligible campaigns, and administrators can manage campaigns, prizes, participants, and draw results.

## User groups

1. Visitor — browse published campaign information and public winner announcements.
2. Registered user — authenticate using phone OTP, manage their profile, and participate in eligible campaigns.
3. Administrator — manage campaign lifecycle, prizes, participant operations, and winner draws.

Administrator authorization must be assigned through a trusted server-side process. A client-side route guard is not an authorization boundary.

## Functional scope

### Public
- Home
- Giveaway listing / exploration
- Giveaway detail
- Public winner listing

### Registered user
- Phone OTP registration and sign-in
- Profile
- My participations
- Participation history
- Winner status

### Administrator
- Dashboard
- Giveaway management
- Prize management
- Participant management
- Winner management
- Giveaway draw

## Core business rules

- A participant must be authenticated before joining a giveaway.
- A user may join a giveaway only once; enforce UNIQUE (giveaway_id, user_id).
- Participation is allowed only when campaign status and time window permit it.
- Campaign status is restricted to draft, upcoming, active, completed, or cancelled.
- Prize quantity must be at least 1.
- A winner's prize must belong to the same giveaway.
- The draw operation must be atomic and must not allocate more winners than prize quantity.
- The default recommended rule is at most one win per user per giveaway; enforce UNIQUE (giveaway_id, user_id) on winners if this rule remains approved for the final SQL contract.
- Public clients may read only campaign, prize, and winner information intended for publication.
- Users may read their own private profile and participation records.
- Administrative operations require a trusted admin authorization check.

## Non-functional requirements

- Mobile-first responsive UI; minimum supported layout width 320px.
- TypeScript strict mode.
- Supabase publishable key only in browser code; the key is intentionally hardcoded in src/lib/supabase.ts.
- No service-role or secret keys in frontend code.
- RLS enabled on all exposed application tables.
- No credentials or OTP values stored in application localStorage.
- Pin dependencies and commit a lockfile when dependencies are installed.
- Keep database migrations versioned and reviewed before remote application.

## Supabase connection

- Selected project: mvwflakurihhakdrlteg.
- API URL: https://mvwflakurihhakdrlteg.supabase.co.
- Browser authentication uses the project's public publishable key, hardcoded in src/lib/supabase.ts.
- The publishable key is not a secret and does not bypass Row Level Security. Database access remains governed by grants and RLS policies.
- No database migration has been applied, no tables have been created or changed, and no Edge Functions have been deployed as part of this connection change.

## Out of scope for initial scaffold

- Production SMS provider configuration
- Database migration execution
- Production deployment
- Payment, shipping, or prize fulfilment integrations
