create type public.provider_verification_status as enum (
  'pending',
  'under_review',
  'approved',
  'rejected'
);

create table public.provider_onboarding_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  business_name text not null check (char_length(business_name) between 2 and 150),
  professional_category text not null check (char_length(professional_category) between 2 and 100),
  status public.provider_verification_status not null default 'pending',
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id),
  review_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index provider_onboarding_status_idx
  on public.provider_onboarding_requests(status);

alter table public.provider_onboarding_requests enable row level security;

create policy "Users can read their provider onboarding request"
on public.provider_onboarding_requests
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can submit their provider onboarding request"
on public.provider_onboarding_requests
for insert
to authenticated
with check (
  (select auth.uid()) = user_id
  and status = 'pending'
);

create trigger provider_onboarding_updated_at
before update on public.provider_onboarding_requests
for each row
execute function public.set_updated_at();

grant select, insert
on public.provider_onboarding_requests
to authenticated;
