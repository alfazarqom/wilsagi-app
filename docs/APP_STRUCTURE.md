# Application Structure

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Lucide React
- Supabase JavaScript client

## Route map

| Route | Access | Purpose |
| --- | --- | --- |
| / | Public | Home |
| /giveaways | Public | Explore campaigns |
| /giveaways/:giveawayId | Public | Campaign detail |
| /winners | Public | Published winners |
| /login | Public | Phone OTP sign-in |
| /register | Public | Phone OTP registration |
| /profile | Authenticated | User profile |
| /my-participations | Authenticated | Participation history |
| /admin | Admin | Dashboard |
| /admin/giveaways | Admin | Campaign management |
| /admin/prizes | Admin | Prize management |
| /admin/participants | Admin | Participant management |
| /admin/winners | Admin | Winner management and draw |

## Source layout

- src/app — application shell and route composition
- src/components — reusable UI components
- src/features/auth — phone OTP and session lifecycle
- src/features/giveaways — campaign listing and detail
- src/features/participants — registration and user participation
- src/features/winners — winner announcements and draw result views
- src/features/admin — administrative workflows
- src/layouts — public, authenticated, and admin layouts
- src/lib — Supabase client and shared utilities
- src/types — TypeScript domain contracts

## Data access

The browser Supabase client is initialized from the project URL and public publishable key hardcoded in `src/lib/supabase.ts`. No Vite environment variables are required. The publishable key is intentionally public and does not bypass database grants or Row Level Security. Privileged operations must be implemented in a trusted server/database boundary and must never use a service-role or secret key in browser code.

## Routing and authorization

Routes express navigation, not database authorization. Every protected operation must also be enforced by RLS or a trusted server-side function. Admin status must come from trusted authorization metadata or an equivalent server-controlled source.

## Selected Supabase project

- Project ref: `mvwflakurihhakdrlteg`
- API URL: `https://mvwflakurihhakdrlteg.supabase.co`
- Client configuration: hardcoded public publishable key in `src/lib/supabase.ts`

The browser client is configured, but no database migration, table creation, policy change, Edge Function deployment, or application deployment is included in this PR.
