# Permissions

Authenticated users may read their own profile and roles, and may create/read/update/delete their own addresses. The database policies use `auth.uid()` and do not allow cross-user access.

Professional/business verification is not represented by basic email registration. Provider role assignment is not evidence of professional verification. Future verification records should use separate status and evidence tables.

Provider onboarding requests are private to their submitter. Approval and provider-role assignment require a trusted server/admin process and are not available through client-side code or RLS grants.
