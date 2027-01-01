-- Harden future auth-user provisioning without rewriting or overwriting existing data.

do $$
declare
  trigger_count bigint;
  function_trigger_count bigint;
  trigger_function oid;
  trigger_type smallint;
  trigger_enabled "char";
  trigger_has_condition boolean;
  intended_function_oid oid;
begin
  intended_function_oid :=
    to_regprocedure('public.handle_new_auth_user()')::oid;

  select count(*)
  into trigger_count
  from pg_trigger t
  join pg_class c on c.oid = t.tgrelid
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'auth'
    and c.relname = 'users'
    and t.tgname = 'on_auth_user_created'
    and not t.tgisinternal;

  select count(*)
  into function_trigger_count
  from pg_trigger t
  join pg_class c on c.oid = t.tgrelid
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'auth'
    and c.relname = 'users'
    and not t.tgisinternal
    and intended_function_oid is not null
    and t.tgfoid = intended_function_oid;

  if function_trigger_count IS DISTINCT FROM trigger_count then
    raise exception
      'unexpected auth.users trigger configuration: named-trigger count differs from handle_new_auth_user target count';
  end if;

  if trigger_count > 1 then
    raise exception
      'multiple on_auth_user_created triggers exist on auth.users';
  end if;

  if trigger_count = 1 then
    select
      t.tgfoid,
      t.tgtype,
      t.tgenabled,
      t.tgqual is not null
    into
      trigger_function,
      trigger_type,
      trigger_enabled,
      trigger_has_condition
    from pg_trigger t
    join pg_class c on c.oid = t.tgrelid
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'auth'
      and c.relname = 'users'
      and t.tgname = 'on_auth_user_created'
      and not t.tgisinternal;

    if trigger_function IS DISTINCT FROM intended_function_oid
      or trigger_type <> 5
      or trigger_enabled <> 'O'
      or trigger_has_condition IS DISTINCT FROM false
    then
      raise exception
        'on_auth_user_created exists but is not an enabled, unconditional row-level AFTER INSERT trigger on auth.users targeting public.handle_new_auth_user';
    end if;
  end if;
end;
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  derived_display_name text;
begin
  derived_display_name := left(
    regexp_replace(
      coalesce(new.raw_user_meta_data ->> 'display_name', ''),
      '^[[:space:]]+|[[:space:]]+$',
      '',
      'g'
    ),
    100
  );

  if derived_display_name = '' then
    derived_display_name := left(
      regexp_replace(
        split_part(coalesce(new.email, ''), '@', 1),
        '^[[:space:]]+|[[:space:]]+$',
        '',
        'g'
      ),
      100
    );
  end if;

  if derived_display_name = '' then
    derived_display_name := null;
  end if;

  insert into public.profiles (id, display_name)
  values (new.id, derived_display_name)
  on conflict (id) do nothing;

  insert into public.user_roles (user_id, role)
  values (new.id, 'owner')
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

do $$
declare
  trigger_count bigint;
  function_trigger_count bigint;
  trigger_function oid;
  trigger_type smallint;
  trigger_enabled "char";
  trigger_has_condition boolean;
  intended_function_oid oid;
begin
  intended_function_oid :=
    to_regprocedure('public.handle_new_auth_user()')::oid;

  select count(*)
  into trigger_count
  from pg_trigger t
  join pg_class c on c.oid = t.tgrelid
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'auth'
    and c.relname = 'users'
    and t.tgname = 'on_auth_user_created'
    and not t.tgisinternal;

  select count(*)
  into function_trigger_count
  from pg_trigger t
  join pg_class c on c.oid = t.tgrelid
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'auth'
    and c.relname = 'users'
    and not t.tgisinternal
    and intended_function_oid is not null
    and t.tgfoid = intended_function_oid;

  if function_trigger_count IS DISTINCT FROM trigger_count then
    raise exception
      'unexpected auth.users trigger configuration: named-trigger count differs from handle_new_auth_user target count';
  end if;

  if trigger_count > 1 then
    raise exception
      'multiple on_auth_user_created triggers exist on auth.users';
  end if;

  if trigger_count = 1 then
    select
      t.tgfoid,
      t.tgtype,
      t.tgenabled,
      t.tgqual is not null
    into
      trigger_function,
      trigger_type,
      trigger_enabled,
      trigger_has_condition
    from pg_trigger t
    join pg_class c on c.oid = t.tgrelid
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'auth'
      and c.relname = 'users'
      and t.tgname = 'on_auth_user_created'
      and not t.tgisinternal;

    if trigger_function IS DISTINCT FROM intended_function_oid
      or trigger_type <> 5
      or trigger_enabled <> 'O'
      or trigger_has_condition IS DISTINCT FROM false
    then
      raise exception
        'on_auth_user_created exists but is not an enabled, unconditional row-level AFTER INSERT trigger on auth.users targeting public.handle_new_auth_user';
    end if;
  else
    create trigger on_auth_user_created
    after insert on auth.users
    for each row
    execute function public.handle_new_auth_user();
  end if;
end;
$$;
