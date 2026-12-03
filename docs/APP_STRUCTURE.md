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

The browser uses a Supabase client initialized from VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY. Missing environment variables leave the client uninitialized. Privileged operations must be implemented in a trusted server/database boundary and never use a service-role key in the browser.

## Routing and authorization

Routes express navigation, not database authorization. Every protected operation must also be enforced by RLS or a trusted server-side function. Admin status must come from trusted authorization metadata or an equivalent server-controlled source.
