'use server';

import { createServerSupabaseClient } from '@petista/database/server';

export type AddressInput = {
  label: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postal_code: string;
  country: string;
};

export type AddressRecord = {
  id: string;
  label: string;
  line1: string;
  line2: string | null;
  city: string;
  region: string | null;
  postal_code: string;
  country: string;
};

type ActionResult<T> = { data: T } | { error: string };

async function getAuthenticatedClient() {
  const supabase = await createServerSupabaseClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return { ok: false, error: 'Your session has expired. Please sign in again.' } as const;
  return { ok: true, supabase, user } as const;
}

export async function updateProfileAction(displayName: string): Promise<ActionResult<{ display_name: string }>> {
  const name = displayName.trim();
  if (!name || name.length > 100) return { error: 'Name is required and must be 100 characters or fewer.' };

  const auth = await getAuthenticatedClient();
  if (!auth.ok) return { error: auth.error };
  const { data, error } = await auth.supabase
    .from('profiles')
    .update({ display_name: name })
    .eq('id', auth.user.id)
    .select('display_name')
    .single();
  if (error) return { error: error.message || 'We could not update your profile.' };
  return { data: { display_name: data.display_name ?? name } };
}

function normalizeAddress(input: AddressInput): { value?: Omit<AddressRecord, 'id'>; error?: string } {
  const label = input.label.trim();
  const line1 = input.line1.trim();
  const line2 = input.line2.trim();
  const city = input.city.trim();
  const region = input.region.trim();
  const postalCode = input.postal_code.trim();
  const country = input.country.trim();

  if (!label || label.length > 60) return { error: 'Address label must be between 1 and 60 characters.' };
  if (!line1 || line1.length > 200) return { error: 'Address line 1 must be between 1 and 200 characters.' };
  if (line2.length > 200) return { error: 'Address line 2 must be 200 characters or fewer.' };
  if (!city || city.length > 120) return { error: 'City must be between 1 and 120 characters.' };
  if (!postalCode || postalCode.length > 30) return { error: 'Postal code must be between 1 and 30 characters.' };
  if (country.length < 2 || country.length > 80) return { error: 'Country must be between 2 and 80 characters.' };

  return {
    value: {
      label,
      line1,
      line2: line2 || null,
      city,
      region: region || null,
      postal_code: postalCode,
      country,
    },
  };
}

export async function saveAddressAction(input: AddressInput, id?: string): Promise<ActionResult<AddressRecord>> {
  const normalized = normalizeAddress(input);
  if (normalized.error || !normalized.value) return { error: normalized.error ?? 'Address details are invalid.' };
  const auth = await getAuthenticatedClient();
  if (!auth.ok) return { error: auth.error };

  const query = id
    ? auth.supabase
        .from('user_addresses')
        .update(normalized.value)
        .eq('id', id)
        .eq('user_id', auth.user.id)
    : auth.supabase
        .from('user_addresses')
        .insert({ ...normalized.value, user_id: auth.user.id });
  const { data, error } = await query
    .select('id,label,line1,line2,city,region,postal_code,country')
    .single();
  if (error) return { error: error.message || 'We could not save this address.' };
  return { data: data as AddressRecord };
}

export async function deleteAddressAction(id: string): Promise<ActionResult<{ id: string }>> {
  const auth = await getAuthenticatedClient();
  if (!auth.ok) return { error: auth.error };
  const { error } = await auth.supabase
    .from('user_addresses')
    .delete()
    .eq('id', id)
    .eq('user_id', auth.user.id);
  if (error) return { error: error.message || 'We could not delete this address.' };
  return { data: { id } };
}
