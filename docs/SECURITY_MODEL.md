# WILSAGI Security Model

## Authentication

Use Supabase Auth phone OTP. Normalize phone numbers to E.164 before calling Auth. The hosted project must enable phone authentication and configure an SMS provider before live OTP can work.

Expected client flow:
1. Request OTP with signInWithOtp({ phone }).
2. Verify the submitted code with verifyOtp({ phone, token, type: "sms" }).
3. Read the authenticated session from Supabase Auth.
4. Resolve the user's WILSAGI profile using the authenticated UUID.

Do not implement custom password storage or custom JWT issuance in the browser.

## Phone OTP operational safeguards

- Configure a supported SMS provider in Supabase.
- Configure OTP expiry and request rate limits.
- Add CAPTCHA / abuse controls before public launch.
- Keep SMS provider credentials only in Supabase-managed secrets.
- Provide a safe resend cooldown and clear error states in the UI.
- Consider number recycling and account recovery procedures.

## Authorization

- Enable RLS for every exposed table.
- Use ownership predicates for user-owned rows.
- Admin role must be assigned through trusted server-side administration, not user-editable metadata.
- Use least privilege for grants and policies.
- Avoid SECURITY DEFINER unless there is a documented need and a reviewed privilege boundary.
- Every privileged Edge Function or RPC must validate the caller and intended operation.
- Public winner display must use a sanitized endpoint that returns only approved winner fields and only for giveaways with status `completed`; never expose `wilsagi_users.phone` or unrestricted profile rows.

## Browser configuration and secrets

The browser client is configured in `src/lib/supabase.ts` with the selected project's URL and public publishable key. The publishable key is designed for client exposure; it is not an authorization control and does not bypass grants or RLS.

Allowed in browser:
- Supabase project URL
- Supabase publishable key

Never allowed in browser:
- Supabase service_role key
- Supabase secret key
- SMS provider secret
- JWT signing secret
- Database password

## Draw operation

Winner selection and insertion must happen in one database transaction or equivalent atomic operation. The server/database boundary must enforce campaign eligibility, prize capacity, participant eligibility, and duplicate winner rules. Client-supplied winner IDs must never be trusted.

## Current implementation state

The browser Supabase client is configured for project `mvwflakurihhakdrlteg`. This repository scaffold does not yet configure Auth flows, create database tables or policies, or deploy Edge Functions. No remote database changes are included in this PR.
