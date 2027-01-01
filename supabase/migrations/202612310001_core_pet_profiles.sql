-- Migration 005: Core Pet Profiles
-- Creates owner-managed pet records with strict RLS.

create table public.pets (
  id uuid primary key default gen_random_uuid(),

  owner_id uuid not null default auth.uid()
    references auth.users(id) on delete cascade,

  name text not null,

  species_category text not null,

  species_detail text,

  breed text,

  date_of_birth date,

  sex text,

  notes text,

  created_at timestamptz not null default now(),

  updated_at timestamptz not null default now(),

  constraint pets_name_length_check
    check (
      char_length(
        regexp_replace(name, '^[[:space:]]+|[[:space:]]+$', '', 'g')
      ) between 1 and 100
    ),

  constraint pets_species_category_check
    check (
      species_category in (
        'dog',
        'cat',
        'bird',
        'reptile',
        'fish',
        'small_mammal',
        'amphibian',
        'other_exotic'
      )
    ),

  constraint pets_species_detail_length_check
    check (
      species_detail is null
      or char_length(
        regexp_replace(species_detail, '^[[:space:]]+|[[:space:]]+$', '', 'g')
      ) between 1 and 100
    ),

  constraint pets_breed_length_check
    check (
      breed is null
      or char_length(
        regexp_replace(breed, '^[[:space:]]+|[[:space:]]+$', '', 'g')
      ) between 1 and 100
    ),

  constraint pets_sex_check
    check (
      sex is null
      or sex in ('male', 'female', 'unknown', 'not_specified')
    ),

  constraint pets_notes_length_check
    check (
      notes is null
      or char_length(notes) <= 2000
    )
);

create index pets_owner_id_created_at_idx
  on public.pets (owner_id, created_at desc);

alter table public.pets enable row level security;

create policy pets_select_own
  on public.pets
  for select
  to authenticated
  using (owner_id = (select auth.uid()));

create policy pets_insert_own
  on public.pets
  for insert
  to authenticated
  with check (owner_id = (select auth.uid()));

create policy pets_update_own
  on public.pets
  for update
  to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy pets_delete_own
  on public.pets
  for delete
  to authenticated
  using (owner_id = (select auth.uid()));

revoke all on table public.pets from public, anon;

grant select, insert, update, delete
  on table public.pets
  to authenticated;

create trigger pets_updated_at
before update on public.pets
for each row
execute function public.set_updated_at();
