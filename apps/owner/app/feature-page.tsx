import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from './application-shell';
import { BackendNotice, EmptyState, FeatureArtwork, PageHeader, Surface } from './ui/page-ui';
import Icon, { type IconName } from './ui/petista-icon';

export type FeatureModule = {
  title: string;
  description: string;
  icon: IconName;
};

export default async function FeaturePage({
  title,
  description,
  dependency,
  modules,
  icon,
}: {
  title: string;
  description: string;
  dependency: string;
  modules: FeatureModule[];
  icon: IconName;
}) {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');
  const { data: profile } = await supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle();
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      <PageHeader eyebrow="OWNER WORKSPACE" title={title} description={description} />
      <div className="feature-stack">
        <BackendNotice title={`${title} is not connected to a data service yet`}>
          {dependency} This screen does not display sample account records or claim that information is being saved.
        </BackendNotice>
        <div className="feature-layout">
          <div className="feature-stack">
            <Surface className="surface-pad">
              <div className="surface-title-row">
                <div><h3>{title} workspace</h3><p>Designed to support these areas when their data and permissions are available.</p></div>
              </div>
              <div className="feature-grid">
                {modules.map((module) => (
                  <article className="feature-tile" key={module.title}>
                    <span className="feature-tile-icon"><Icon name={module.icon} /></span>
                    <h3>{module.title}</h3>
                    <p>{module.description}</p>
                  </article>
                ))}
              </div>
            </Surface>
            <Surface className="feature-empty-panel">
              <FeatureArtwork icon={icon} />
              <EmptyState
                icon={icon}
                eyebrow="NO CONNECTED RECORDS"
                title={`Nothing to show in ${title.toLowerCase()} yet`}
                description="This area will show your own information once its backend service is implemented. No records have been invented for this view."
              />
            </Surface>
          </div>
          <aside className="feature-stack">
            <Surface className="surface-pad">
              <div className="surface-title-row"><div><h3>Available today</h3><p>Connected owner features</p></div></div>
              <div className="quick-link-list">
                <Link className="quick-link" href="/pets"><Icon name="paw" />Your pet profiles<Icon name="chevron" className="quick-link-arrow" /></Link>
                <Link className="quick-link" href="/profile"><Icon name="user" />Personal profile<Icon name="chevron" className="quick-link-arrow" /></Link>
              </div>
            </Surface>
            <BackendNotice title="Your account stays protected">
              Any future data connection must use the authenticated account and the existing owner-only access boundaries.
            </BackendNotice>
          </aside>
        </div>
      </div>
    </ApplicationShell>
  );
}
