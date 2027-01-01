import { redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../application-shell';
import OnboardingFlow from './onboarding-flow';
import { PageHeader } from '../ui/page-ui';

export const dynamic = 'force-dynamic';

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams?: Promise<{ step?: string; pet?: string }>;
}) {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');
  const [{ data: profile }, { data: address }] = await Promise.all([
    supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle(),
    supabase.from('user_addresses').select('id').eq('user_id', user.id).limit(1).maybeSingle(),
  ]);
  const params = await searchParams;
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      <PageHeader eyebrow="WELCOME TO PETISTA" title="A few thoughtful first steps" description="Add the details you want to keep close. You can skip optional information and return to it later." />
      <OnboardingFlow
        initialName={profile?.display_name ?? ''}
        hasAddress={Boolean(address)}
        initialStep={params?.step === '3' ? 3 : params?.step === '2' ? 2 : 0}
        petAdded={params?.pet === 'added'}
      />
    </ApplicationShell>
  );
}
