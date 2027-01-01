-- ============================================================
-- PETISTA: INITIAL IDENTITY AND ACCESS CONTROL
-- Migration: 202612300001_identity.sql
-- ============================================================

-- 1. EXTENSIONS
create extension if not exists "pgcrypto";


-- 2. CUSTOM ROLE TYPE
create type public.petista_role as enum (
  'owner',
  'provider'
);


-- 3. USER PROFILES
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,

  display_name text
    check (
      display_name is null
      or char_length(display_name) between 1 and 100
    ),

  avatar_url text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


-- 4. USER APPLICATION ROLES
create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,

  role public.petista_role not null,

  created_at timestamptz not null default now(),

  primary key (user_id, role)
);


-- 5. USER ADDRESSES
create table public.user_addresses (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null references auth.users(id) on delete cascade,

  label text not null default 'Home'
    check (char_length(label) between 1 and 60),

  line1 text not null
    check (char_length(line1) between 1 and 200),

  line2 text
    check (
      line2 is null
      or char_length(line2) between 1 and 200
    ),

  city text not null
    check (char_length(city) between 1 and 120),

  region text,

  postal_code text not null
    check (char_length(postal_code) between 1 and 30),

  country text not null
    check (char_length(country) between 2 and 80),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


-- 6. INDEXES
create index user_addresses_user_id_idx
  on public.user_addresses(user_id);


-- 7. AUTOMATIC UPDATED_AT FUNCTION
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;


-- 8. UPDATED_AT TRIGGERS
create trigger profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

create trigger user_addresses_updated_at
before update on public.user_addresses
for each row
execute function public.set_updated_at();


-- 9. ENABLE ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.user_addresses enable row level security;


-- 10. PROFILE SECURITY POLICIES
create policy "Users can read their profile"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);

create policy "Users can update their profile"
on public.profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);


-- 11. ROLE SECURITY POLICIES
create policy "Users can read their roles"
on public.user_roles
for select
to authenticated
using ((select auth.uid()) = user_id);

-- Users may assign themselves the basic owner role only.
-- Provider roles must be granted through a trusted server-side process.
create policy "Users can assign their own owner role"
on public.user_roles
for insert
to authenticated
with check (
  (select auth.uid()) = user_id
  and role = 'owner'
);


-- 12. ADDRESS SECURITY POLICIES
create policy "Users can read their addresses"
on public.user_addresses
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their addresses"
on public.user_addresses
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their addresses"
on public.user_addresses
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their addresses"
on public.user_addresses
for delete
to authenticated
using ((select auth.uid()) = user_id);


-- 13. AUTOMATIC PROFILE AND OWNER ROLE CREATION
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


  -- Every new account receives the basic owner role.
  -- Never trust registration metadata to grant provider access.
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


-- 14. AUTH USER CREATION TRIGGER
create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_auth_user();


-- 15. DATABASE PERMISSIONS
grant select, update
on public.profiles
to authenticated;

grant select, insert
on public.user_roles
to authenticated;

grant select, insert, update, delete
on public.user_addresses
to authenticated;


-- ============================================================
-- END OF PETISTA INITIAL IDENTITY MIGRATION
-- ============================================================