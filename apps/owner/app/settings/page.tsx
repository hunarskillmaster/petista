import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../application-shell';
import { BackendNotice, FeatureArtwork, PageHeader, Surface } from '../ui/page-ui';
import Icon from '../ui/petista-icon';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');
  const { data: profile } = await supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle();
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      <PageHeader eyebrow="YOUR ACCOUNT" title="Settings" description="Manage account access and understand which preferences are currently supported." />
      <div className="feature-stack">
        <Surface className="surface-pad">
          <div className="surface-title-row"><div><h3>Account</h3><p>Identity and security for your PETISTA login.</p></div></div>
          <div className="settings-row">
            <span className="settings-row-icon"><Icon name="user" /></span>
            <span><strong>Personal profile</strong><small>Update your name and saved addresses.</small></span>
            <Link className="petista-button petista-button-secondary" href="/profile">Open profile</Link>
          </div>
          <div className="settings-row">
            <span className="settings-row-icon"><Icon name="lock" /></span>
            <span><strong>Password</strong><small>Request a secure password reset email.</small></span>
            <Link className="petista-button petista-button-secondary" href="/forgot-password">Reset password</Link>
          </div>
        </Surface>
        <div className="settings-note-row">
          <FeatureArtwork icon="settings" />
          <BackendNotice title="Preference controls are not saved yet">
            The current database does not include notification, language, theme, or accessibility preference fields. No switches are shown as active until those settings have an approved persistence path.
          </BackendNotice>
        </div>
      </div>
    </ApplicationShell>
  );
}
