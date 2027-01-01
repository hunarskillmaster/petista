import { redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../application-shell';
import ProfileManager from './profile-manager';
import type { AddressRecord } from './actions';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');

  const [{ data: profile }, { data: addressRows, error: addressError }] = await Promise.all([
    supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle(),
    supabase.from('user_addresses').select('id,label,line1,line2,city,region,postal_code,country').eq('user_id', user.id).order('created_at', { ascending: false }),
  ]);
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      {addressError && <p className="inline-notice error" role="alert">Saved addresses could not be loaded. Refresh the page to try again.</p>}
      <ProfileManager
        initialDisplayName={displayName}
        email={user.email ?? ''}
        avatarUrl={profile?.avatar_url ?? null}
        initialAddresses={(addressRows ?? []) as AddressRecord[]}
      />
    </ApplicationShell>
  );
}
