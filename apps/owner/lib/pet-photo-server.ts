import 'server-only';

import { createClient, type User } from '@supabase/supabase-js';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';

export const PET_PHOTO_BUCKET = 'pet-photos';
export const MAX_PET_PHOTO_BYTES = 4 * 1024 * 1024;

type OwnerContext =
  | {
      ok: true;
      supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>;
      user: User;
    }
  | { ok: false; response: Response };

export async function requireOwnerContext(): Promise<OwnerContext> {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);

  if (!user) {
    return { ok: false, response: Response.json({ error: 'Sign in to continue.' }, { status: 401 }) };
  }
  if (error) {
    return { ok: false, response: Response.json({ error: 'We could not verify your account.' }, { status: 503 }) };
  }
  if (!roles.includes('owner')) {
    return { ok: false, response: Response.json({ error: 'Owner access is required.' }, { status: 403 }) };
  }

  return { ok: true, supabase, user };
}

export function isSameOriginRequest(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export function createPetPhotoAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error('Server-side Supabase service credentials are not configured.');
  }

  return createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function deletePhotoIfUnreferenced(
  admin: ReturnType<typeof createPetPhotoAdminClient>,
  path: string,
) {
  try {
    const { data: pet, error: referenceError } = await admin
      .from('pets')
      .select('id')
      .eq('photo_path', path)
      .limit(1)
      .maybeSingle();

    if (referenceError) return { deleted: false, error: referenceError };
    if (pet) return { deleted: false, referenced: true };

    const { error: deleteError } = await admin.storage.from(PET_PHOTO_BUCKET).remove([path]);
    if (deleteError) return { deleted: false, error: deleteError };
    return { deleted: true };
  } catch (error) {
    return { deleted: false, error };
  }
}
