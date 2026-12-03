# WILSAGI Database Schema

- Database: Supabase PostgreSQL
- Schema version: 1.0.0
- Status: reviewed design contract; not applied to any Supabase project

## Tables

### wilsagi_users

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key; recommended same UUID as auth.users.id |
| name | text | NOT NULL |
| phone | text | NOT NULL, UNIQUE; normalize to E.164 |
| created_at | timestamptz | NOT NULL, DEFAULT now() |

Recommended relationship: id references auth.users(id) ON DELETE CASCADE. The profile creation/synchronization mechanism must be implemented and tested in a later migration. No auth trigger is installed by this scaffold.

### wilsagi_giveaways

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key, DEFAULT gen_random_uuid() |
| title | text | NOT NULL |
| description | text | NULL |
| image_url | text | NULL |
| status | text | DEFAULT 'draft'; allowed: draft, upcoming, active, completed, cancelled |
| start_at | timestamptz | NULL |
| end_at | timestamptz | NULL |
| created_at | timestamptz | NOT NULL, DEFAULT now() |

Recommended checks: status allowlist; start_at <= end_at when both are present.

### wilsagi_prizes

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key, DEFAULT gen_random_uuid() |
| giveaway_id | uuid | NOT NULL, FK to wilsagi_giveaways.id ON DELETE CASCADE |
| name | text | NOT NULL |
| image_url | text | NULL |
| quantity | integer | NOT NULL, DEFAULT 1, CHECK quantity >= 1 |

Recommended composite key support: UNIQUE (giveaway_id, id), so a winner can reference a prize belonging to its own giveaway.

### wilsagi_participants

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key, DEFAULT gen_random_uuid() |
| giveaway_id | uuid | NOT NULL, FK to wilsagi_giveaways.id ON DELETE CASCADE |
| user_id | uuid | NOT NULL, FK to wilsagi_users.id ON DELETE CASCADE |
| created_at | timestamptz | NOT NULL, DEFAULT now() |

Required unique constraint: UNIQUE (giveaway_id, user_id).

### wilsagi_winners

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key, DEFAULT gen_random_uuid() |
| giveaway_id | uuid | NOT NULL, FK to wilsagi_giveaways.id ON DELETE CASCADE |
| prize_id | uuid | NOT NULL, FK to wilsagi_prizes.id ON DELETE RESTRICT |
| user_id | uuid | NOT NULL, FK to wilsagi_users.id ON DELETE RESTRICT |
| created_at | timestamptz | NOT NULL, DEFAULT now() |

Required integrity recommendation: composite FK (giveaway_id, prize_id) references wilsagi_prizes(giveaway_id, id). This prevents attaching a prize from a different giveaway.

Recommended business constraint: UNIQUE (giveaway_id, user_id) if one person may win only once per giveaway. Confirm this rule in the final draw specification.

## Relationship summary

- giveaways 1:N prizes
- giveaways 1:N participants
- users 1:N participants
- giveaways 1:N winners
- prizes 1:N winners
- users 1:N winners

## Security baseline

Enable RLS on all five tables in exposed schemas.

- Public/anon: read only published giveaway and prize data. Because the v1.0 schema has no separate winner-publication column, public winner visibility is tied to the parent giveaway reaching status `completed`.
- Public winner names must be returned through a trusted, sanitized read endpoint (for example, an Edge Function) that selects only the approved display fields. Do not grant public access to `wilsagi_users.phone` or expose the full profile row.
- Authenticated users: read/update only their own profile where allowed; read their own participation records; create participation only for themselves and eligible campaigns.
- Admin: manage campaigns, prizes, participants, and winners only after a trusted admin-role check.
- Never rely on hidden UI controls or client-side route guards as access control.
- Never expose service-role or secret keys in browser code.

The exact policies, grants, admin role source, sanitized public-winner endpoint, and draw RPC/function must be reviewed in SQL before deployment.

## Draw integrity

The draw must run atomically. It must validate campaign eligibility, participant eligibility, remaining prize quantity, and duplicate-winner rules inside the trusted database transaction. Concurrent draw requests must not over-allocate a prize. Random selection, auditability, and rerun/cancellation rules require an explicit implementation specification.

## Migration status

No SQL migration is included or applied by this repository initialization. A future migration must be reviewed, tested locally, and explicitly approved before applying it to a remote Supabase project.
