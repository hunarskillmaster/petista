import { redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../application-shell';
import { BackendNotice, FeatureArtwork, PageHeader, Surface } from '../ui/page-ui';
import Icon from '../ui/petista-icon';

export const dynamic = 'force-dynamic';

export default async function PetistaAiPage() {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');
  const { data: profile } = await supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle();
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      <PageHeader eyebrow="PETISTA AI" title="A thoughtful care companion" description="A future place to learn, organise routines, and prepare questions for your veterinarian." />
      <div className="ai-workspace">
        <div className="ai-conversation">
          <div className="ai-conversation-heading">
            <span className="ai-mark"><Icon name="spark" /></span>
            <div><strong>PETISTA AI</strong><small>Responsible pet-care guidance</small></div>
          </div>
          <div className="ai-empty">
            <FeatureArtwork icon="spark" />
            <h3>Your conversation starts when the secure service is ready.</h3>
            <p>No AI provider is configured, so PETISTA is not sending prompts or generating replies.</p>
          </div>
          <div className="ai-composer">
            <label htmlFor="ai-message">Message PETISTA AI</label>
            <textarea id="ai-message" disabled placeholder="Chat will be available after secure integration…" rows={3} />
            <div><span>Conversation service not connected</span><button className="petista-button" type="button" disabled>Send</button></div>
          </div>
        </div>
        <aside className="feature-stack">
          <BackendNotice title="Secure integration required">
            AI requests must be sent through a trusted server integration. No provider API key is exposed to the browser, and no conversation is stored.
          </BackendNotice>
          <Surface className="surface-pad">
            <div className="surface-title-row"><div><h3>Designed to help with</h3><p>General education, not veterinary diagnosis.</p></div></div>
            <div className="ai-suggestions">
              <span>Preparing questions for a vet visit</span>
              <span>Understanding general care terminology</span>
              <span>Thinking through a daily routine</span>
            </div>
            <p className="ai-safety-note"><Icon name="health" /> For urgent or concerning symptoms, contact a veterinary professional directly.</p>
          </Surface>
        </aside>
      </div>
    </ApplicationShell>
  );
}
