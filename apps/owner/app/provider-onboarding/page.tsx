import Link from 'next/link';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../application-shell';
import { PageHeader, Surface } from '../ui/page-ui';
import Icon from '../ui/petista-icon';

export const dynamic = 'force-dynamic';

export default async function ProviderOnboardingPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string; submitted?: string }>;
}) {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) redirect('/login');
  if (roles.includes('provider')) redirect('/provider-studio');
  const params = await searchParams;

  const [{ data: request, error: requestError }, { data: profile }] = await Promise.all([
    supabase
      .from('provider_onboarding_requests')
      .select('status,business_name,professional_category,review_notes,submitted_at')
      .eq('user_id', user.id)
      .maybeSingle(),
    supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle(),
  ]);
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';

  async function submitRequest(formData: FormData) {
    'use server';
    const server = await createServerSupabaseClient();
    const session = await server.auth.getUser();
    if (session.error || !session.data.user) redirect('/login');
    const businessName = String(formData.get('business_name') ?? '').trim();
    const category = String(formData.get('professional_category') ?? '').trim();
    if (businessName.length < 2 || businessName.length > 150 || category.length < 2 || category.length > 100) {
      redirect('/provider-onboarding?error=invalid');
    }
    const { error: insertError } = await server
      .from('provider_onboarding_requests')
      .insert({ user_id: session.data.user.id, business_name: businessName, professional_category: category, status: 'pending' });
    if (insertError) redirect('/provider-onboarding?error=save');
    revalidatePath('/provider-onboarding');
    redirect('/provider-onboarding?submitted=1');
  }

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      <PageHeader
        eyebrow="PROVIDER VERIFICATION"
        title="Request provider access"
        description="Submit your business details for review. A request does not grant provider permissions."
      />
      {params?.error === 'invalid' && <p className="inline-notice error" role="alert">Check the business name and professional category, then try again.</p>}
      {params?.error === 'save' && <p className="inline-notice error" role="alert">We could not submit your request. If you already submitted one, its current status is shown below.</p>}
      {params?.submitted === '1' && <p className="inline-notice" role="status">Your request was submitted for review.</p>}
      {requestError && <p className="inline-notice error" role="alert">We could not load your request status. Refresh the page to try again.</p>}

      {request ? (
        <Surface className="surface-pad onboarding-request">
          <span className="onboarding-status-icon"><Icon name={request.status === 'approved' ? 'check' : 'shield'} /></span>
          <p className="eyebrow">VERIFICATION REQUEST</p>
          <h3>{request.status === 'pending' ? 'Your request is under review' : `Request ${String(request.status).replace('_', ' ')}`}</h3>
          <p className="page-description">{request.business_name} · {request.professional_category}</p>
          {request.review_notes && <p className="review-notes">{request.review_notes}</p>}
          {request.status === 'approved'
            ? <p className="request-footnote">Provider access is attached to your verified account. <Link href="/provider-studio">Open Provider Studio</Link>.</p>
            : <p className="request-footnote">Provider permissions are assigned only by a trusted reviewer. This request can’t be edited or resubmitted through the current account tools.</p>}
        </Surface>
      ) : !requestError ? (
        <Surface className="surface-pad onboarding-form-card">
          <div className="surface-title-row"><div><h3>About your practice</h3><p>These details are submitted as a private verification request.</p></div></div>
          <form className="onboarding-form" action={submitRequest}>
            <label className="field">Business or practice name
              <input name="business_name" minLength={2} maxLength={150} required autoComplete="organization" />
            </label>
            <label className="field">Professional category
              <input name="professional_category" minLength={2} maxLength={100} required placeholder="Veterinarian, groomer, sitter…" />
            </label>
            <p className="field-hint">Submitting this form does not grant a provider role. Review and role assignment happen through a trusted process.</p>
            <button className="petista-button petista-button-primary" type="submit">Submit for verification</button>
          </form>
        </Surface>
      ) : null}
    </ApplicationShell>
  );
}
