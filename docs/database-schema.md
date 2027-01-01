# Database schema

Initial migration: `202612300001_identity.sql`

- `profiles`: private identity metadata, owned by `auth.users`.
- `user_roles`: many-to-many role assignment for `owner` and `provider`.
- `user_addresses`: private postal addresses owned by a user.

The migration creates indexes, timestamp defaults, constraints, ownership foreign keys, RLS policies and an auth-user trigger that creates a profile. Apply through the Supabase migration workflow after review. Do not edit production data with destructive SQL.

Provider onboarding migration: `202612300002_provider_onboarding.sql`

- `provider_onboarding_requests`: owner-scoped provider verification request.
- Authenticated users can submit/read their own pending request.
- Provider role assignment is intentionally outside client-side RLS policies and remains a trusted administrative operation.
