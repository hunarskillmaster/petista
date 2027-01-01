import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../application-shell';
import { EmptyState } from '../ui/page-ui';
import Icon from '../ui/petista-icon';
import PetIllustration from '../pets/pet-illustration';

type PetSummary = {
  id: string;
  name: string;
  species_category: string;
  species_detail: string | null;
  breed: string | null;
  date_of_birth: string | null;
};

const speciesLabels: Record<string, string> = {
  dog: 'Dog',
  cat: 'Cat',
  bird: 'Bird',
  reptile: 'Reptile',
  fish: 'Fish',
  small_mammal: 'Small mammal',
  amphibian: 'Amphibian',
  other_exotic: 'Other / exotic',
};

function ageLabel(dateOfBirth: string | null) {
  if (!dateOfBirth) return null;
  const birth = new Date(`${dateOfBirth}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return null;
  const now = new Date();
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  if (now.getDate() < birth.getDate()) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years > 0) return `${years} ${years === 1 ? 'year' : 'years'} old`;
  if (months > 0) return `${months} ${months === 1 ? 'month' : 'months'} old`;
  return 'Under a month old';
}

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error: sessionError } = await getSessionRoles(supabase);
  if (sessionError || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');

  const [{ data: profile }, { data: petRows, error: petsError }] = await Promise.all([
    supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle(),
    supabase.from('pets').select('id,name,species_category,species_detail,breed,date_of_birth').eq('owner_id', user.id).order('created_at', { ascending: false }),
  ]);
  const pets = (petRows ?? []) as PetSummary[];
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'there';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const today = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());

  return (
    <ApplicationShell
      displayName={displayName}
      email={user.email ?? ''}
      avatarUrl={profile?.avatar_url ?? null}
      roles={roles}
    >
      <section className="dashboard-welcome">
        <div className="dashboard-welcome-copy">
          <p className="eyebrow">{today}</p>
          <h2>{greeting}, {displayName.split(/\s+/)[0]}.</h2>
          <p>Your PETISTA space is ready. Add a pet profile or continue with the information you’ve already saved.</p>
        </div>
        <div className="dashboard-welcome-art" aria-hidden="true"><Icon name="paw" /></div>
        <div className="dashboard-welcome-actions">
          <Link className="petista-button petista-button-primary" href="/pets?add=1"><Icon name="plus" />Add a pet</Link>
          <Link className="petista-button petista-button-secondary" href="/profile">Your profile</Link>
        </div>
      </section>

      <div className="metric-row">
        <article className="metric-card"><span>Pet profiles</span><strong>{pets.length}</strong><small>Saved to your account</small></article>
        <article className="metric-card"><span>Account</span><strong>Owner</strong><small>Authenticated PETISTA profile</small></article>
        <article className="metric-card"><span>Next step</span><strong>{pets.length ? 'Care' : 'Pets'}</strong><small>{pets.length ? 'Explore your pet workspace' : 'Create your first pet profile'}</small></article>
      </div>

      <div className="dashboard-grid">
        <section className="surface surface-pad">
          <div className="surface-title-row">
            <div><h3>Your pets</h3><p>Profiles currently connected to your account.</p></div>
            {pets.length > 0 && <Link className="text-button" href="/pets">View all</Link>}
          </div>
          {petsError ? (
            <p className="inline-notice error" role="alert">We couldn’t load your pet profiles. Please refresh and try again.</p>
          ) : pets.length ? (
            <div className="pet-preview-list">
              {pets.slice(0, 4).map((pet) => (
                <Link className="pet-preview" href={`/pets/${pet.id}`} key={pet.id}>
                  <PetIllustration species={pet.species_category} variant={pet.species_detail} className="pet-avatar" />
                  <span className="pet-preview-copy">
                    <strong>{pet.name}</strong>
                    <small>{speciesLabels[pet.species_category] ?? pet.species_category}{pet.breed ? ` · ${pet.breed}` : ''}{ageLabel(pet.date_of_birth) ? ` · ${ageLabel(pet.date_of_birth)}` : ''}</small>
                  </span>
                  <Icon name="chevron" className="pet-preview-arrow" />
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              icon="paw"
              title="Your pet profiles start here"
              description="Add a profile to keep your companion’s existing details together. You can add more than one pet."
              action={<Link className="petista-button petista-button-primary" href="/pets?add=1"><Icon name="plus" />Add your first pet</Link>}
            />
          )}
        </section>

        <section className="surface surface-pad">
          <div className="surface-title-row"><div><h3>Continue with PETISTA</h3><p>Useful places in your owner workspace.</p></div></div>
          <nav className="quick-link-list" aria-label="Quick links">
            <Link className="quick-link" href="/profile"><Icon name="user" />Complete your profile<Icon name="chevron" className="quick-link-arrow" /></Link>
            <Link className="quick-link" href="/healthcare"><Icon name="health" />Healthcare workspace<Icon name="chevron" className="quick-link-arrow" /></Link>
            <Link className="quick-link" href="/marketplace"><Icon name="search" />Explore services and places<Icon name="chevron" className="quick-link-arrow" /></Link>
            <Link className="quick-link" href="/settings"><Icon name="settings" />Account settings<Icon name="chevron" className="quick-link-arrow" /></Link>
          </nav>
        </section>
      </div>
    </ApplicationShell>
  );
}
