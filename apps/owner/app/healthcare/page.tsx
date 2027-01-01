import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../application-shell';
import { BackendNotice, EmptyState, FeatureArtwork, PageHeader, Surface } from '../ui/page-ui';
import Icon from '../ui/petista-icon';
import PetIllustration from '../pets/pet-illustration';

type PetOption = { id: string; name: string; species_category: string; species_detail: string | null };

const healthcareModules = [
  ['Medical history', 'Visit notes and records from real care providers.', 'health'],
  ['Vaccinations', 'Administered doses and due dates.', 'check'],
  ['Medication', 'Treatment instructions and schedules.', 'calendar'],
  ['Reminders', 'Upcoming care reminders and completion status.', 'bell'],
] as const;

export const dynamic = 'force-dynamic';

export default async function HealthcarePage({
  searchParams,
}: {
  searchParams?: Promise<{ pet?: string }>;
}) {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');
  const params = await searchParams;
  const [{ data: profile }, { data: petRows, error: petsError }] = await Promise.all([
    supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle(),
    supabase.from('pets').select('id,name,species_category,species_detail').eq('owner_id', user.id).order('created_at', { ascending: false }),
  ]);
  const pets = (petRows ?? []) as PetOption[];
  const selectedPet = pets.find((pet) => pet.id === params?.pet);
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      <PageHeader eyebrow="PET HEALTH" title="Healthcare" description="A future home for each pet’s health information and care history." />
      {petsError && <p className="inline-notice error" role="alert">We could not load your pet profiles. Refresh the page to try again.</p>}
      {pets.length > 0 && (
        <Surface className="surface-pad healthcare-selector">
          <form action="/healthcare" method="get" className="healthcare-selector-form">
            <label className="field" htmlFor="healthcare-pet">Choose a pet
              <select id="healthcare-pet" name="pet" defaultValue={selectedPet?.id ?? ''}>
                <option value="">All pets</option>
                {pets.map((pet) => <option value={pet.id} key={pet.id}>{pet.name} · {pet.species_category.replace('_', ' ')}</option>)}
              </select>
            </label>
            <button className="petista-button petista-button-secondary" type="submit">View selection</button>
          </form>
          {selectedPet && <p className="healthcare-selected">Showing the healthcare workspace for <strong>{selectedPet.name}</strong>.</p>}
        </Surface>
      )}
      <div className="feature-stack healthcare-content">
        <BackendNotice title="Healthcare data is not supported by the current schema">
          The existing database stores pet profile details only. Medical records, vaccination history, medication schedules, healthcare reminders, and attachments need separate approved backend support.
        </BackendNotice>
        <div className="feature-layout">
          <div className="feature-stack">
            <Surface className="surface-pad">
              <div className="surface-title-row"><div><h3>Healthcare overview</h3><p>Information will be organised by pet when connected records are available.</p></div></div>
              <div className="feature-grid">
                {healthcareModules.map(([title, description, icon]) => (
                  <article className="feature-tile" key={title}><span className="feature-tile-icon"><Icon name={icon} /></span><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
            </Surface>
            <Surface className="feature-empty-panel">
              <FeatureArtwork icon="health" />
              <EmptyState
                icon="health"
                eyebrow="NO CONNECTED HEALTH RECORDS"
                title={selectedPet ? `No health records connected for ${selectedPet.name}` : 'No health records connected'}
                description="This workspace will display only records saved through a supported healthcare service. No medical history or reminders are fabricated here."
              />
            </Surface>
          </div>
          <aside className="feature-stack">
            <Surface className="surface-pad">
              <div className="surface-title-row"><div><h3>Pet profiles</h3><p>Healthcare starts with the pet information you have saved.</p></div></div>
              {pets.length ? (
                <div className="pet-preview-list">
                  {pets.slice(0, 4).map((pet) => (
                    <Link className="pet-preview" href={`/pets/${pet.id}`} key={pet.id}>
                      <PetIllustration species={pet.species_category} variant={pet.species_detail} className="pet-avatar" />
                      <span className="pet-preview-copy"><strong>{pet.name}</strong><small>{pet.species_category.replace('_', ' ')}</small></span>
                      <Icon name="chevron" className="pet-preview-arrow" />
                    </Link>
                  ))}
                </div>
              ) : (
                <EmptyState icon="paw" title="Add a pet profile" description="Pet profiles are supported today; healthcare records are not." action={<Link className="petista-button petista-button-primary" href="/pets?add=1">Add a pet</Link>} />
              )}
            </Surface>
          </aside>
        </div>
      </div>
    </ApplicationShell>
  );
}
