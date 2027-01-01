-- Non-destructive backfill for accounts created before role/profile provisioning.
insert into public.profiles (id, display_name)
select
  u.id,
  left(
    btrim(
      coalesce(
        nullif(
          btrim(coalesce(u.raw_user_meta_data ->> 'display_name', '')),
          ''
        ),
        nullif(
          btrim(split_part(coalesce(u.email, ''), '@', 1)),
          ''
        )
      )
    ),
    100
  )
from auth.users u
where not exists (
  select 1
  from public.profiles p
  where p.id = u.id
)
on conflict (id) do nothing;

insert into public.user_roles (user_id, role)
select u.id, 'owner'
from auth.users u
left join public.user_roles ur
  on ur.user_id = u.id
 and ur.role = 'owner'
where ur.user_id is null
on conflict (user_id, role) do nothing;

create or replace function public.approve_provider_onboarding(
  p_request_id uuid,
  p_review_notes text default null
)
returns public.provider_onboarding_requests
language plpgsql
security definer
set search_path = ''
as $$
declare
  request_row public.provider_onboarding_requests;
  reviewer_id uuid;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'provider onboarding approval requires the service role';
  end if;

  select *
  into request_row
  from public.provider_onboarding_requests
  where id = p_request_id
    and status = 'pending'
  for update;

  if request_row.id is null then
    raise exception 'provider onboarding request is not pending';
  end if;

  insert into public.user_roles (user_id, role)
  values (request_row.user_id, 'provider')
  on conflict do nothing;

  reviewer_id := auth.uid();
  if reviewer_id is not null and not exists (
    select 1
    from auth.users
    where id = reviewer_id
  ) then
    reviewer_id := null;
  end if;

  update public.provider_onboarding_requests
  set status = 'approved',
      reviewed_at = now(),
      reviewed_by = reviewer_id,
      review_notes = nullif(trim(coalesce(p_review_notes, '')), '')
  where id = p_request_id
  returning * into request_row;

  return request_row;
end;
$$;

revoke all on function public.approve_provider_onboarding(uuid, text) from public, anon, authenticated;
grant execute on function public.approve_provider_onboarding(uuid, text) to service_role;

create or replace function public.reject_provider_onboarding(
  p_request_id uuid,
  p_review_notes text default null
)
returns public.provider_onboarding_requests
language plpgsql
security definer
set search_path = ''
as $$
declare
  request_row public.provider_onboarding_requests;
  reviewer_id uuid;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'provider onboarding rejection requires the service role';
  end if;

  reviewer_id := auth.uid();
  if reviewer_id is not null and not exists (
    select 1
    from auth.users
    where id = reviewer_id
  ) then
    reviewer_id := null;
  end if;

  update public.provider_onboarding_requests
  set status = 'rejected',
      reviewed_at = now(),
      reviewed_by = reviewer_id,
      review_notes = nullif(trim(coalesce(p_review_notes, '')), '')
  where id = p_request_id
    and status = 'pending'
  returning * into request_row;

  if request_row.id is null then
    raise exception 'provider onboarding request is not pending';
  end if;

  return request_row;
end;
$$;

revoke all on function public.reject_provider_onboarding(uuid, text) from public, anon, authenticated;
grant execute on function public.reject_provider_onboarding(uuid, text) to service_role;
