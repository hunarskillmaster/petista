# PETISTA build status

Updated: 2026-12-31

## Current migration status

- Migration `001` — Identity: **Applied and verified in the existing Supabase project.**
- Migration `002` — Provider onboarding: **Applied and verified in the existing Supabase project.**
- Migration `003` — Identity backfill and provider review: **Applied and verified in the existing Supabase project.**
  - The local `202612300003_identity_backfill_and_provider_review.sql` file was subsequently modified.
  - The exact original deployed SQL file has not been recovered independently from a verified local history source.
  - The current local file is not proof of the SQL that was deployed.
- Migration `004` — Signup trigger hardening: **Prepared locally; not applied.**
  - Live preflight has not been run.
  - Post-migration verification has not been completed.
- This documentation reconciliation task did not connect to Supabase, execute SQL, or perform a live database check.

## Existing project

- React 19 / TypeScript / Tailwind CSS / Vite Design Playground is present and preserved.
- The playground is `/design-system` and was production-built successfully.
- The previous project had no Supabase configuration or database migrations.
- Existing project has no git repository metadata.

## Architecture conflict

The repository was a Vite playground, not a Next.js monorepo. Rather than deleting it, a pnpm workspace was added and two Next.js App Router applications were created alongside the working playground. This is a safe migration path.

## Implemented

- pnpm workspace skeleton
- Next.js owner and provider applications
- Unified owner application shell with shared navigation and Provider Studio route
- Registration experience selection for owner/provider/both
- Non-destructive existing-user backfill migration implemented and applied historically
- Trusted service-role provider approval RPC implemented and applied historically
- Trusted service-role provider rejection RPC implemented and applied historically
- Server-confirmed role switcher and session enforcement
- Unified navigation routes now exist as clearly labelled, non-production placeholders
- Provider onboarding submission page added
- Shared UI tokens, database, authentication, types and validation packages
- Supabase browser/server client configuration
- Cookie-based SSR session utilities
- Registration, login, logout and protected dashboard placeholders
- Owner/provider role-aware routing
- Initial identity migration with RLS
- Provider onboarding request migration applied historically
- Architecture and setup documentation

## Not configured

- Supabase URL and publishable key: configured locally in `.env.local`
- Owner and Provider app-local `.env.local` files: configured with the same public Supabase project
- Supabase migrations `001`, `002`, and `003`: applied and verified historically in the existing project
- Migration `004`: not applied
- Email verification and redirect configuration
- Automated test suites
- Production domains and deployment

## Validation

- Previous playground production build passed.
- Owner and Provider production builds passed.
- Unified Owner TypeScript check passed.
- Provider TypeScript check passed.
- Unified Owner production build passed.
- Final unified Owner production build passed after review fixes.
- Unified registration route returned HTTP 200 after fixes.
- Owner and Provider HTTP landing pages were verified locally.
- Unified owner registration route was verified over HTTP.
- Unified Owner application production build passed.
- TypeScript checks passed for both Next applications.
- Supabase public auth endpoint was reachable with the configured project.
- Supabase registration/login/logout/session persistence and RLS tests remain pending live preflight and verification.
- Migration `004` live preflight has not been run.
- No live database access or SQL execution was performed during this documentation reconciliation.

## Security and functionality review — 2026-12-30

### Security findings

- No direct provider self-grant path was found in the reviewed migration or application code.
- `public.user_roles` permits authenticated inserts only for `owner`.
- Provider onboarding inserts are limited to the caller's own `user_id` and `pending` status.
- Migration `003` supplies trusted, service-role-only approval/rejection functions.
- Provider role approval is not available through ordinary application or RLS paths.
- The reviewed migration does not delete or rewrite existing authentication, profile or role data.

### Functionality findings

- Registration has Owner/Provider/Both selection, but `petista_experience` is metadata only and does not create provider onboarding or provider access.
- Provider registration and `Both` do not currently produce provider functionality.
- Unified navigation links to `/pets`, `/healthcare`, `/bookings`, `/marketplace`, `/community`, `/petista-ai`, `/notifications` and `/settings`; these routes are not implemented and currently return 404.
- Provider Studio is role-protected but all business workflows are placeholders.
- No role-switching implementation exists; the navigation only conditionally reveals Provider Studio.
- Middleware refreshes auth sessions but does not enforce authentication or redirect unauthenticated users.
- Before migration `003`, existing users could lack profiles or owner roles and be redirected away from `/dashboard`. Migration `003` was subsequently applied and verified historically.
- Provider onboarding request submission UI/API, review workflow, role grant, rejection and revocation are incomplete.

### Historical pre-migration next steps

1. Backfill existing `auth.users` with profiles and owner roles in a non-destructive, reviewed migration.
2. Implement a server-side provider onboarding submission and trusted review/approval service.
3. Implement provider role grants/revocation only after approval through a trusted server/admin process.
4. Implement or remove the broken unified navigation routes.
5. Implement role switching as a server-confirmed UI selector; never grant roles client-side.
6. Add live tests for registration, session persistence, existing-user access, RLS and attempted provider self-grant.

Migration `003` subsequently supplied the historical backfill and trusted approval/rejection functions. These are historical next steps, not current instructions to rerun migration `003`.

No migration was applied and no database data was changed during this 2026-12-30 review.

## Final architecture consistency audit — 2026-12-30

### Production architecture

- `apps/owner` is the only intended production application.
- `apps/provider` remains development/reference source only and is not required for the unified production website.
- Owner and Provider share package dependencies, but Provider source is not imported by Owner.
- The Provider app is not a deployment target for the unified product.

### Registration and role model

- Owner registration is assigned only the basic owner role by the database trigger.
- Provider and Both selections are registration metadata only.
- Provider selection does not directly grant provider privileges.
- Both routes to provider onboarding rather than granting provider access.
- Provider onboarding submission is scoped to the authenticated user and restricted to pending status.
- Role switching changes only the active-experience cookie and route; it does not modify privileges.

### Existing accounts

- Migration `003` historically backfilled missing profiles and owner roles for existing `auth.users`.
- Existing authentication records are not deleted or rewritten.
- The backfill is non-destructive and grants no provider access.
- No live database access was performed during this documentation reconciliation.
- The local migration `003` file was modified after the prior production application; it must not be treated as a record of deployed SQL.

### Migration consistency — historical local review

- `001` creates the initial identity objects and owner-role trigger.
- `002` creates provider onboarding state, RLS and the timestamp trigger.
- `003` backfills existing accounts and adds trusted approve/reject functions.
- Migration `003` uses `auth.role() = 'service_role'`, and is not callable by ordinary authenticated users.
- No duplicate table/type/function declarations were found across `001`-`003`.
- Historical migration order was `001`, then `002`, then `003`.
- Migration `003` depends on `provider_onboarding_requests`, `set_updated_at` and `petista_role`.
- The approve/reject functions check `auth.role() = 'service_role'`, revoke EXECUTE from ordinary roles and grant EXECUTE to `service_role`.
- Provider role assignment is possible only through the trusted approve RPC.
- The reviewed migrations contain no destructive `DROP`, `TRUNCATE` or delete statements.

### Remaining incomplete routes

- `/pets`, `/healthcare`, `/bookings`, `/marketplace`, `/community`, `/petista-ai`, `/notifications` and `/settings` exist as explicitly labelled placeholders.
- `/provider-studio` is role-protected but provider workflows remain placeholders.
- Registration, login, logout, session persistence, role switching and RLS remain untested against live Supabase.

### Verification

- Owner typecheck: passed.
- Provider typecheck: passed.
- Owner production build: passed.
- No migrations were applied during this 2026-12-30 local audit.
- No production data or credentials were modified.

### Historical migration recommendation

The earlier staging recommendation was superseded by the confirmed historical application of migrations `001`, `002`, and `003`.

Do not rerun migration `003` based on this document or because the local file differs from its deployed version.

## Production migration read-only audit — 2026-12-30

This section is retained as historical audit documentation. It was written before the later local modification of migration `003`.

No Supabase connection was made and no SQL or migration was executed during that audit.

### Migration 001

- Migration `001` matches the currently expected identity objects: `profiles`, `user_roles`, `user_addresses`, `petista_role`, auth trigger, updated-at function/triggers and RLS policies.
- Migration `001` is recorded as applied and verified in the existing Supabase project.
- Do not rerun `001`.

### Migration 002

Migration `002` is recorded as applied and verified in the existing Supabase project.

The local migration `002` file was not modified during this reconciliation.

Migration `002` creates `provider_verification_status`, `provider_onboarding_requests`, `provider_onboarding_status_idx`, `provider_onboarding_updated_at`, and two provider-onboarding RLS policies.

### Migration 003

Migration `003` is recorded as applied and verified in the existing Supabase project.

The local `202612300003_identity_backfill_and_provider_review.sql` file was modified after that production application.

The exact original deployed SQL file has not been recovered independently from verified local history. Prior conversation text is not independently verified file history.

Do not rerun migration `003`. Do not treat the current local file as proof of deployed SQL. Any future reconciliation requires a verified original or an authorized migration-history decision.

The previously identified local corrections are historical notes only. They must not be interpreted as instructions to reapply or replace migration `003`.

### Privilege and RLS findings

- Authenticated `user_roles` INSERT is restricted to `owner`.
- Approval/rejection functions require `auth.role() = 'service_role'`.
- `PUBLIC`, `anon`, and `authenticated` EXECUTE are revoked.
- EXECUTE is granted only to `service_role`.
- Role switching changes only an experience cookie and route.
- Provider onboarding INSERT is restricted to the authenticated user's own pending request.
- Provider onboarding UPDATE/DELETE is not granted to authenticated users.

### Execution order

1. Migration `001` — applied and verified historically.
2. Migration `002` — applied and verified historically.
3. Migration `003` — applied and verified historically.

Migration `004` is prepared locally and remains unapplied.

### Manual backup/recovery precautions

- Record a restorable backup/PITR recovery point.
- Confirm no concurrent migration or deployment is active.
- Confirm migration `001` objects exist.
- Confirm migration `002` and `003` objects against the authoritative migration history before any diagnostic work.
- Retain the recovery point until post-migration verification is complete.
- Stop on any SQL conflict or failed statement; do not blindly rerun.

### Historical/diagnostic preflight SQL for migration 002

This query is retained only as historical diagnostic documentation. It is not permission to rerun migration `002`.

```sql
select
  to_regprocedure('public.set_updated_at()') is not null as updated_at_function_exists,
  coalesce(
    pg_get_function_result(
      to_regprocedure('public.set_updated_at()')
    ) = 'trigger',
    false
  ) as updated_at_function_is_trigger,
  to_regtype('public.provider_verification_status') is null as status_type_absent,
  to_regclass('public.provider_onboarding_requests') is null as onboarding_table_absent,
  to_regclass('public.provider_onboarding_status_idx') is null as status_index_absent,
  not exists (
    select 1
    from pg_trigger t
    join pg_class c on c.oid = t.tgrelid
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public'
      and c.relname = 'provider_onboarding_requests'
      and not t.tgisinternal
  ) as onboarding_trigger_absent,
  not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'provider_onboarding_requests'
  ) as onboarding_policies_absent;
```

The required state is `updated_at_function_exists = true`, `updated_at_function_is_trigger = true`, and every `_absent` check `true`.

If `updated_at_function_exists` is false, migration `001` is missing or the function signature differs: inspect migration history and stop.

If `updated_at_function_is_trigger` is false, the object resolved by `public.set_updated_at()` is not the trigger function required by migration `002`: stop and inspect it.

If `status_type_absent`, `onboarding_table_absent`, `status_index_absent`, `onboarding_trigger_absent`, or `onboarding_policies_absent` is false, an object or policy already exists: stop and inspect migration history. Do not rerun or recreate migration `002`.

The preflight must also confirm:

- `provider_onboarding_requests` has no existing trigger or policy of any kind before migration `002`; migration `002` will create exactly one trigger and two named policies.
- `provider_onboarding_status_idx` is checked specifically in `public`.
- `provider_verification_status` has exactly `pending`, `under_review`, `approved`, and `rejected`.

If an object already exists, stop and inspect its definition and migration history. Do not rerun migration `002` or recreate/drop it.

### Post-migration verification SQL for migration 002

```sql
select typname, enumlabel
from pg_type t
join pg_enum e on e.enumtypid = t.oid
where typname = 'provider_verification_status'
order by enumsortorder;

select table_name
from information_schema.tables
where table_schema = 'public'
  and table_name = 'provider_onboarding_requests';

select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename = 'provider_onboarding_requests';

select policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename = 'provider_onboarding_requests'
order by policyname;
```

### Historical/diagnostic preflight SQL for migration 003

This query is retained only as historical diagnostic documentation. It is not permission to rerun migration `003`.

```sql
select
  to_regclass('public.provider_onboarding_requests') is not null as onboarding_table_exists,
  to_regprocedure('public.approve_provider_onboarding(uuid,text)') is null as approve_function_absent,
  to_regprocedure('public.reject_provider_onboarding(uuid,text)') is null as reject_function_absent,
  not exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'approve_provider_onboarding'
  ) as approve_name_absent,
  not exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'reject_provider_onboarding'
  ) as reject_name_absent,
  (
    select count(*)
    from auth.users u
    left join public.profiles p on p.id = u.id
    left join public.user_roles ur
      on ur.user_id = u.id
     and ur.role = 'owner'
    where p.id is null or ur.user_id is null
  ) as users_needing_backfill;
```

Stop and inspect if `onboarding_table_exists` is false or any function check indicates an existing signature or overload. Do not rerun migration `003` when approval/rejection functions already exist.

### Post-migration verification SQL for migration 003

```sql
select
  count(*) filter (where p.id is null) as users_missing_profiles,
  count(*) filter (where ur.user_id is null) as users_missing_owner_role
from auth.users u
left join public.profiles p on p.id = u.id
left join public.user_roles ur
  on ur.user_id = u.id
 and ur.role = 'owner';

select
  p.proname,
  r.rolname,
  has_function_privilege(r.oid, p.oid, 'EXECUTE') as can_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
cross join pg_roles r
where n.nspname = 'public'
  and p.proname in (
    'approve_provider_onboarding',
    'reject_provider_onboarding'
  )
  and r.rolname in ('anon', 'authenticated', 'service_role')
order by p.proname, r.rolname;
```

Expected:

- `users_missing_profiles = 0`
- `users_missing_owner_role = 0`
- `anon.can_execute = false`
- `authenticated.can_execute = false`
- `service_role.can_execute = true`

Additional read-only checks:

```sql
select
  p.proname,
  p.prosecdef,
  p.proconfig
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'approve_provider_onboarding',
    'reject_provider_onboarding'
  )
order by p.proname;

select
  policyname,
  cmd,
  roles,
  qual,
  with_check
from pg_policies
where schemaname = 'public'
  and tablename = 'user_roles'
order by policyname;
```

Both functions must have `prosecdef = true` and a fixed `search_path` configuration. The `user_roles` policy set must continue to allow authenticated inserts only for `owner`.

## Highest-severity follow-up fixes — 2026-12-30

- Added a non-destructive backfill migration for existing `auth.users`.
- Added a provider onboarding submission route.
- Added trusted service-role-only approve and reject RPCs.
- Added server-confirmed role switching.
- Added middleware protection for dashboard/provider routes.
- Added previously missing navigation destinations as clearly labelled placeholders.
- Provider onboarding, role switching and RLS behavior remain untested against Supabase until migrations are applied.

## Migration 004 — Signup trigger hardening

**Prepared locally — not yet applied**

Migration `202612300004_signup_trigger_hardening.sql` is prepared to:

- Replace `public.handle_new_auth_user()` with a compatible trigger function signature.
- Trim and truncate derived display names to the existing 100-character limit.
- Fall back safely from missing/empty metadata to the email local part.
- Permit `null` display names when no usable value exists.
- Preserve existing profiles and roles with conflict-safe inserts.
- Continue assigning only the basic `owner` role.
- Preserve `SECURITY DEFINER` and an explicitly empty search path.
- Preserve the existing `after insert on auth.users` trigger behavior.
- Avoid creating a duplicate trigger.

The migration is not applied and no Supabase project was contacted.

### Migration 004 audit

- Function signature remains `public.handle_new_auth_user()` with no arguments and trigger return type; the existing `on_auth_user_created` attachment is compatible.
- The trigger remains `AFTER INSERT ON auth.users FOR EACH ROW`.
- The trigger is created only when `on_auth_user_created` is absent for `auth.users`.
- Trigger count is checked before properties are read.
- More than one matching trigger raises an explicit exception.
- Exactly one trigger has all properties validated before acceptance.
- Existing trigger definitions are inspected before migration logic proceeds.
- A trigger with the correct name but incorrect table, event, row mode, function target or enabled status raises an explicit exception instead of being silently accepted.
- Trigger event validation uses PostgreSQL catalog flags: row-level `(tgtype & 1) = 1`, AFTER `(tgtype & 2) = 0`, and INSERT `(tgtype & 4) = 4`.
- Function-target validation uses `tgfoid IS DISTINCT FROM 'public.handle_new_auth_user()'::regprocedure::oid`.
- Enabled validation requires `tgenabled = 'O'`.
- Valid existing triggers are not dropped or recreated.
- The migration does not intentionally modify or overwrite trigger state.
- The function remains `SECURITY DEFINER` with `set search_path = ''`.
- Profile and owner-role inserts use fully qualified public tables and conflict-safe inserts.
- Existing profiles and roles are not overwritten.
- Metadata is trimmed and truncated to 100 characters.
- Empty metadata falls back to a trimmed, truncated email local part.
- Missing or empty usable values produce `null`.
- Signup still creates one profile and only the basic `owner` role.
- Provider metadata is ignored by role assignment.

### Migration 004 line-by-line comparison with migration 001

- Function name, trigger return type, `SECURITY DEFINER` and `set search_path = ''` are unchanged.
- The original `insert into public.profiles (id, display_name)` behavior is preserved.
- The original `on conflict (id) do nothing` behavior is preserved.
- The original owner-role insert behavior is preserved.
- The original `on conflict do nothing` role behavior is preserved using the explicit composite conflict target.
- The original trigger event remains `AFTER INSERT ON auth.users FOR EACH ROW`.
- The original metadata field `raw_user_meta_data ->> 'display_name'` remains in use.
- The original email fallback `split_part(coalesce(new.email, ''), '@', 1)` remains in use.
- Metadata and email values are now trimmed and bounded to 100 characters.
- Empty metadata now falls back to the email local part instead of being inserted as an empty display name.
- Empty or missing values may now become `null`, which is valid under the existing profile check.
- No existing profile or role row is overwritten.
- Provider privileges are never assigned by the signup trigger.

### Migration 004 direct comparison with migration 001

The original migration `001` function and trigger are:

```sql
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin

  insert into public.profiles (
    id,
    display_name
  )
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'display_name', ''),
      split_part(coalesce(new.email, ''), '@', 1)
    )
  )
  on conflict (id) do nothing;

  insert into public.user_roles (
    user_id,
    role
  )
  values (
    new.id,
    'owner'
  )
  on conflict do nothing;

  return new;

end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_auth_user();
```

Comparison:

- Function name/signature, trigger name, event, table, row mode, `SECURITY DEFINER` and empty search path are unchanged.
- Profile and owner-role insert behavior is unchanged.
- Metadata and email fallback fields are unchanged.
- Provider privileges are never assigned.
- Display-name derivation is now trimmed, bounded to 100 characters and `null` when both sources are unusable.
- Existing trigger validation now uses catalog flags instead of trigger-definition text.

### Migration 004 preflight

```sql
with function_state as (
  select
    p.oid,
    p.prosecdef,
    coalesce(p.proconfig, array[]::text[]) as proconfig
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public'
    and p.proname = 'handle_new_auth_user'
    and pg_get_function_identity_arguments(p.oid) = ''
),
trigger_state as (
  select
    count(t.oid) as matching_trigger_count,
    max(t.tgenabled::text) as trigger_enabled,
    bool_and((t.tgtype & 1) = 1) as is_row_level,
    bool_and((t.tgtype & 2) = 0) as is_after,
    bool_and((t.tgtype & 4) = 4) as is_insert,
    bool_and(
      t.tgfoid IS NOT DISTINCT FROM f.oid
    ) as correct_function_target
  from pg_trigger t
  join pg_class c on c.oid = t.tgrelid
  join pg_namespace n on n.oid = c.relnamespace
  left join function_state f on true
  where n.nspname = 'auth'
    and c.relname = 'users'
    and t.tgname = 'on_auth_user_created'
    and not t.tgisinternal
)
select
  f.oid is not null as function_exists,
  t.matching_trigger_count,
  t.trigger_enabled,
  t.is_row_level,
  t.is_after,
  t.is_insert,
  t.correct_function_target,
  coalesce(f.prosecdef, false) as is_security_definer,
  coalesce(
    exists (
      select 1
      from unnest(f.proconfig) config_value
      where config_value = 'search_path=""'
    ),
    false
  ) as empty_search_path,
  (
    f.oid is not null
    and coalesce(f.prosecdef, false)
    and coalesce(
      exists (
        select 1
        from unnest(f.proconfig) config_value
        where config_value = 'search_path=""'
      ),
      false
    )
    and t.matching_trigger_count <= 1
    and (
      t.matching_trigger_count = 0
      or (
        t.trigger_enabled = 'O'
        and coalesce(t.is_row_level, false)
        and coalesce(t.is_after, false)
        and coalesce(t.is_insert, false)
        and coalesce(t.correct_function_target, false)
      )
    )
  ) as ready_for_migration
from function_state f
right join trigger_state t on true;
```

The preflight always returns exactly one summary row. `ready_for_migration` is true only when the function is safe and the trigger count is zero or exactly one valid enabled trigger. More than one trigger remains unsafe and must be stopped.

PostgreSQL stores the explicit empty search path as `search_path=""` in `pg_proc.proconfig`; this exact value is used by the preflight and post-migration checks.

Migration 001 confirms `public.user_roles` has `PRIMARY KEY (user_id, role)`, so `ON CONFLICT (user_id, role) DO NOTHING` is retained.

Migration 004 also performs the same explicit trigger-count check before reading properties. More than one matching trigger raises an exception. Zero triggers are created; exactly one is accepted only after catalog-based property validation.

The trigger preflight reports `tgtype` and `pg_get_triggerdef`, and the migration validates catalog flags instead of parsing trigger-definition text.

The migration 004 trigger-validation DO block raises an exception for a wrong table, event, row mode, target function or disabled trigger. It does not drop or recreate a valid existing trigger.

### Migration 004 post-migration verification

```sql
select
  p.prosecdef,
  p.proconfig,
  p.proname,
  pg_get_function_identity_arguments(p.oid) as function_arguments,
  exists (
    select 1
    from unnest(coalesce(p.proconfig, array[]::text[])) config_value
    where config_value = 'search_path=""'
  ) as empty_search_path
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname = 'handle_new_auth_user'
  and pg_get_function_identity_arguments(p.oid) = '';

select
  t.tgname,
  c.relname,
  t.tgenabled,
  pg_get_triggerdef(t.oid) as trigger_definition,
  t.tgfoid,
  p.proname as function_name,
  n.nspname as trigger_schema,
  (t.tgtype & 1) = 1 as is_row_level,
  (t.tgtype & 2) = 0 as is_after,
  (t.tgtype & 4) = 4 as is_insert,
  t.tgfoid IS DISTINCT FROM 'public.handle_new_auth_user()'::regprocedure::oid as wrong_function_target
from pg_trigger t
join pg_class c on c.oid = t.tgrelid
join pg_namespace n on n.oid = c.relnamespace
join pg_proc p on p.oid = t.tgfoid
where n.nspname = 'auth'
  and c.relname = 'users'
  and t.tgname = 'on_auth_user_created'
  and not t.tgisinternal;

select
  count(*) as total_matching_trigger_count
from pg_trigger t
join pg_class c on c.oid = t.tgrelid
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'auth'
  and c.relname = 'users'
  and t.tgname = 'on_auth_user_created'
  and not t.tgisinternal;

select
  count(*) filter (
    where n.nspname = 'auth'
      and c.relname = 'users'
      and t.tgname = 'on_auth_user_created'
      and not t.tgisinternal
      and (t.tgtype & 1) = 1
      and (t.tgtype & 2) = 0
      and (t.tgtype & 4) = 4
      and t.tgfoid IS NOT DISTINCT FROM 'public.handle_new_auth_user()'::regprocedure::oid
      and t.tgenabled = 'O'
  ) as valid_enabled_trigger_count
from pg_trigger t
join pg_class c on c.oid = t.tgrelid
join pg_namespace n on n.oid = c.relnamespace;
```

#### Static installed-function source inspection

```sql
select
  p.oid,
  pg_get_functiondef(p.oid) as function_definition,
  position(
    'provider' in lower(pg_get_functiondef(p.oid))
  ) = 0 as provider_literal_absent
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname = 'handle_new_auth_user'
  and pg_get_function_identity_arguments(p.oid) = '';
```

The source inspection shows what the installed zero-argument function definition contains. It does not prove runtime behavior, test trigger execution, prove that metadata is ignored in every caller path, or prove that provider-role assignment cannot occur through another path. An approved staging signup behavior test would be required to establish runtime behavior.

The function must be `SECURITY DEFINER` with an empty `search_path`; exactly one total trigger and exactly one valid enabled trigger must exist; and it must remain `AFTER INSERT ON auth.users`, row-level, enabled and targeted to `public.handle_new_auth_user()`.

### Function privileges

The trigger is installed on `auth.users` and executes through PostgreSQL’s trigger execution model. Trigger functions are invoked by the trigger manager, not as ordinary callable RPCs by every database role. Explicit `REVOKE ALL ON FUNCTION public.handle_new_auth_user()` should therefore be considered only as a defense-in-depth restriction, not as a replacement for trigger validation.

The existing migration 004 does not add privilege-changing SQL. The recommendation is to investigate and decide privilege behavior during human review before execution:

- `REVOKE ALL ... FROM PUBLIC, anon, authenticated` would reduce direct callable exposure.
- It would not, by itself, prove that trigger execution is safe or that every role can execute the trigger.
- Trigger ownership and execution semantics must be verified against the target PostgreSQL/Supabase configuration.
- If the target project relies on any direct invocation or delegated execution for this function, revoking execute may break that behavior.

Do not add privilege-changing SQL to migration 004 unless the target execution model and `CREATE TRIGGER` ownership behavior are explicitly reviewed and approved.

### Concurrency

Migration 004 checks trigger count and later creates the trigger only when none exists. Concurrent migration execution against the same database is a realistic operational risk if multiple deployments or operators may run migrations at the same time.

The migration itself does not currently acquire a transaction-level advisory lock. Adding an advisory lock is appropriate only if the migration runner cannot already guarantee serialized migration execution. A single transaction-scoped advisory lock keyed to migration 004 would serialize this migration against cooperating processes that use the same lock.

Before adding one, the operator should confirm:

- The migration runner guarantees one migration process at a time.
- Multiple operators or deployers cannot execute migration 004 concurrently.
- Any proposed advisory lock would cover the complete trigger-validation-and-create transaction.
- Other migration processes use or respect the same lock.

An advisory lock would not repair an unrelated, pre-existing duplicate trigger or replace the explicit trigger-count validation. If concurrency is already prevented by the migration platform, no additional lock is required.

No migration 004 change is made here.

Static validation only: no SQL was executed and no Supabase project was connected.

## Staging preparation checklist — 2026-12-30

### Required staging environment variables

The Owner and Provider Next.js applications require public values only:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Optional server-side configuration must remain server-only and must never be supplied to `NEXT_PUBLIC_*` variables:

- `SUPABASE_SECRET_KEY`

The staging project must use distinct URL/key values from production. Do not copy production credentials into staging documentation or source files.

### Separate staging project setup

1. Create a separate Supabase project for staging.
2. Record the staging project URL and publishable key outside source control.
3. Use separate app-local environment files:
   - `apps/owner/.env.local`
   - `apps/provider/.env.local`
4. Set only the two public staging variables in those files.
5. Restart both Next.js applications after changing environment files.
6. Never place a service-role or secret key in browser code or any `NEXT_PUBLIC_*` variable.
7. Keep production `.env.local` files unchanged and do not point staging to the production project URL.

### Historical staging migration order

The following is historical preparation documentation for a separate staging environment, not an instruction to rerun migrations in the existing production project:

- Historical order: `001`, then `002`, then `003`.
- Production status remains: `001`, `002`, and `003` applied and verified historically.
- Migration `004` remains prepared locally and unapplied.
- Do not rerun `001`, `002`, or `003` in the existing production project.
- A staging decision must come from a separately authorized migration plan and verified target migration history.

### Historical staging diagnostic — confirm identity objects

The following read-only query is retained as diagnostic documentation for a separately authorized staging investigation:

```sql
select
  to_regclass('public.profiles') is not null as profiles_exists,
  to_regclass('public.user_roles') is not null as user_roles_exists,
  to_regclass('public.user_addresses') is not null as user_addresses_exists,
  exists (
    select 1
    from pg_trigger
    where tgname = 'on_auth_user_created'
  ) as auth_user_trigger_exists,
  exists (
    select 1
    from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where n.nspname = 'public'
      and t.typname = 'petista_role'
  ) as petista_role_exists;
```

All five values must be `true` for the historical identity-object comparison. If any value is false, stop and inspect migration history; do not rerun or infer an application action from this document.

### SQL verification queries

Run these in the staging SQL Editor using read-only checks.

#### Identity tables and roles

```sql
select table_schema, table_name
from information_schema.tables
where table_schema = 'public'
  and table_name in ('profiles', 'user_roles', 'user_addresses')
order by table_name;

select typname, enumlabel
from pg_type t
join pg_enum e on e.enumtypid = t.oid
where typname = 'petista_role'
order by enumsortorder;
```

#### Provider onboarding table and policies

```sql
select table_name, table_type
from information_schema.tables
where table_schema = 'public'
  and table_name = 'provider_onboarding_requests';

select policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename = 'provider_onboarding_requests'
order by policyname;
```

#### Existing-user backfill

```sql
select
  count(*) filter (where p.id is null) as users_missing_profiles,
  count(*) filter (where ur.user_id is null) as users_missing_owner_role
from auth.users u
left join public.profiles p on p.id = u.id
left join public.user_roles ur
  on ur.user_id = u.id
 and ur.role = 'owner';
```

#### Provider approval/rejection function permissions

```sql
select p.proname, r.rolname, has_function_privilege(r.oid, p.oid, 'EXECUTE') as can_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
cross join pg_roles r
where n.nspname = 'public'
  and p.proname in ('approve_provider_onboarding', 'reject_provider_onboarding')
  and r.rolname in ('anon', 'authenticated', 'service_role')
order by p.proname, r.rolname;
```

#### Provider self-grant prevention

Create staging test users and use Supabase Auth sessions, not SQL elevated roles:

```sql
select policyname, cmd, roles, with_check
from pg_policies
where schemaname = 'public'
  and tablename = 'user_roles';
```

Then attempt, through an authenticated staging session, to insert `role = 'provider'` for that session's user. The operation must fail.

For a controlled SQL Editor simulation, replace the UUID with the staging test user's ID and expect the insert to fail:

```sql
begin;
set local role authenticated;
set local "request.jwt.claim.sub" = '<staging-test-user-uuid>';
insert into public.user_roles (user_id, role)
values ('<staging-test-user-uuid>', 'provider');
rollback;
```

If the insert succeeds, stop immediately and investigate policy/grant changes before continuing.

#### RLS policies

```sql
select schemaname, tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in (
    'profiles',
    'user_roles',
    'user_addresses',
    'provider_onboarding_requests'
  )
order by tablename, policyname;

select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in (
    'profiles',
    'user_roles',
    'user_addresses',
    'provider_onboarding_requests'
  )
order by tablename;
```

### Historical staging tests

- Historical staging database migration order was `001`, `002`, `003`.
- Existing staging auth users receive profiles and owner roles.
- Owner registration creates owner access only.
- Provider registration creates no provider role.
- Both registration creates no provider role and routes to onboarding.
- Provider onboarding is readable and editable only by the submitting user.
- Authenticated users cannot insert provider roles.
- Authenticated users cannot execute approve/reject functions.
- Only `service_role` can execute approve/reject functions.
- Approve creates the provider role exactly once.
- Reject does not create a provider role.
- Provider Studio is visible only after provider-role approval.
- Role switching changes only the experience cookie and route.
- Logout clears the session.
- Login/session persistence survives refresh.
- Cross-user profile, role and onboarding reads are denied.
- Owner and Provider typechecks pass.
- Owner production build passes.
- No browser console errors occur on registration, login, dashboard or onboarding.
- Mobile layouts remain usable.

### Manual environment isolation check

Before starting either application against staging:

1. Open `apps/owner/.env.local` and confirm the URL/key belong to the staging project.
2. Open `apps/provider/.env.local` and confirm it contains the same staging URL/key.
3. Confirm no staging URL/key has been copied into source code or documentation.
4. Confirm the root and app-local production environment files were not changed.
5. Restart both applications after setting staging variables.

Do not use a service-role or secret key in either app-local environment file.

### Staging GO/NO-GO

**GO** only if all are true:

- [ ] Separate staging project URL/key are configured.
- [ ] Production environment files remain unchanged.
- [ ] `001`, `002`, and `003` presence is confirmed directly in staging when staging work is separately authorized.
- [ ] Identity and provider onboarding verification queries pass.
- [ ] Existing-user backfill counts are zero for missing profiles and owner roles.
- [ ] Provider self-grant fails.
- [ ] Approve/reject functions are executable only by `service_role`.
- [ ] Trusted approval creates provider role; rejection does not.
- [ ] RLS denies cross-user access.
- [ ] Auth and role-switch tests pass.
- [ ] Build/typecheck checks pass.

**NO-GO** if any migration conflict, privilege escalation, cross-user RLS failure or missing backfill remains.
