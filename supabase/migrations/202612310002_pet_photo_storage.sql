alter table public.pets
  add column photo_path text;

alter table public.pets
  add constraint pets_photo_path_owner_pet_format_check
  check (
    photo_path is null
    or (
      split_part(photo_path, '/', 1) = owner_id::text
      and split_part(photo_path, '/', 2) = id::text
      and array_length(string_to_array(photo_path, '/'), 1) = 3
      and split_part(photo_path, '/', 3) ~
        '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}[.](jpg|png|webp)$'
    )
  );

insert into storage.buckets (
  id, name, public, file_size_limit, allowed_mime_types
)
values (
  'pet-photos',
  'pet-photos',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
);

revoke insert, update on table public.pets from authenticated;

grant insert (
  name, species_category, species_detail, breed,
  date_of_birth, sex, notes
) on table public.pets to authenticated;

grant update (
  name, species_category, species_detail, breed,
  date_of_birth, sex, notes
) on table public.pets to authenticated;

create policy pet_photos_select_current_owner
  on storage.objects
  as permissive
  for select
  to authenticated
  using (
    bucket_id = 'pet-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1
      from public.pets p
      where p.owner_id = (select auth.uid())
        and p.id::text = (storage.foldername(name))[2]
        and p.photo_path = name
    )
  );

create policy pet_photos_select_guard
  on storage.objects
  as restrictive
  for select
  to anon, authenticated
  using (
    bucket_id <> 'pet-photos'
    or (
      (storage.foldername(name))[1] = (select auth.uid())::text
      and exists (
        select 1
        from public.pets p
        where p.owner_id = (select auth.uid())
          and p.id::text = (storage.foldername(name))[2]
          and p.photo_path = name
      )
    )
  );

create policy pet_photos_insert_guard
  on storage.objects
  as restrictive
  for insert
  to anon, authenticated
  with check (bucket_id <> 'pet-photos');

create policy pet_photos_update_guard
  on storage.objects
  as restrictive
  for update
  to anon, authenticated
  using (bucket_id <> 'pet-photos')
  with check (bucket_id <> 'pet-photos');

create policy pet_photos_delete_guard
  on storage.objects
  as restrictive
  for delete
  to anon, authenticated
  using (bucket_id <> 'pet-photos');

create or replace function public.set_pet_photo_path(
  p_owner_id uuid,
  p_pet_id uuid,
  p_photo_path text
)
returns text
language plpgsql
security invoker
set search_path = pg_catalog
as $function$
declare
  v_old_path text;
  v_expected_pattern text;
begin
  if p_owner_id is null then
    raise exception 'Owner is required';
  end if;

  select p.photo_path
    into v_old_path
    from public.pets p
    where p.id = p_pet_id
      and p.owner_id = p_owner_id
    for update;

  if not found then
    raise exception 'Pet not found for this owner';
  end if;

  if v_old_path is not distinct from p_photo_path then
    return null;
  end if;

  if p_photo_path is not null then
    v_expected_pattern :=
      '^' || p_owner_id::text || '/' || p_pet_id::text ||
      '/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}[.](jpg|png|webp)$';

    if p_photo_path !~ v_expected_pattern then
      raise exception 'Invalid pet photo path';
    end if;

    if not exists (
      select 1
      from storage.objects o
      where o.bucket_id = 'pet-photos'
        and o.name = p_photo_path
    ) then
      raise exception 'Photo object does not exist in pet-photos';
    end if;
  end if;

  update public.pets p
    set photo_path = p_photo_path
    where p.id = p_pet_id
      and p.owner_id = p_owner_id;

  return v_old_path;
end;
$function$;

revoke all on function public.set_pet_photo_path(uuid, uuid, text)
  from public, anon, authenticated;

grant execute on function public.set_pet_photo_path(uuid, uuid, text)
  to service_role;
