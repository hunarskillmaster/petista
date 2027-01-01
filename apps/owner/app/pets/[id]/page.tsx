import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../../application-shell';
import { BackendNotice, PageHeader, Surface } from '../../ui/page-ui';
import Icon from '../../ui/petista-icon';
import PetIllustration from '../pet-illustration';

type Pet = {
  id: string;
  name: string;
  species_category: string;
  species_detail: string | null;
  breed: string | null;
  date_of_birth: string | null;
  sex: string | null;
  notes: string | null;
  photo_path: string | null;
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

const sexLabels: Record<string, string> = {
  male: 'Male',
  female: 'Female',
  unknown: 'Unknown',
  not_specified: 'Not specified',
};

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
}

export const dynamic = 'force-dynamic';

export default async function PetProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { user, roles, error: sessionError } = await getSessionRoles(supabase);
  if (sessionError || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');

  const [{ data: pet, error: petError }, { data: profile }] = await Promise.all([
    supabase
      .from('pets')
      .select('id,name,species_category,species_detail,breed,date_of_birth,sex,notes,photo_path')
      .eq('id', id)
      .eq('owner_id', user.id)
      .maybeSingle(),
    supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle(),
  ]);
  if (!pet && !petError) notFound();
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';
  const petRecord = pet as Pet | null;
  let photoUrl: string | null = null;
  if (petRecord?.photo_path) {
    const { data, error } = await supabase.storage.from('pet-photos').createSignedUrl(petRecord.photo_path, 15 * 60);
    if (error) {
      console.error('Pet profile photo URL could not be created.', error);
    } else {
      photoUrl = data.signedUrl;
    }
  }

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      {petError || !petRecord ? (
        <section className="surface surface-pad" role="alert">
          <p className="inline-notice error">We could not load this pet profile. Please return to My pets and try again.</p>
          <Link className="petista-button petista-button-secondary" href="/pets">Back to My pets</Link>
        </section>
      ) : (
        <>
          <PageHeader
            eyebrow="PET PROFILE"
            title={petRecord.name}
            description={`${speciesLabels[petRecord.species_category] ?? petRecord.species_category}${petRecord.breed ? ` · ${petRecord.breed}` : ''}`}
            actions={
              <Link className="petista-button petista-button-primary" href={`/pets?edit=${encodeURIComponent(petRecord.id)}`}>
                Edit profile
              </Link>
            }
          />
          <div className="pet-detail-layout">
            <Surface className="surface-pad pet-detail-summary">
              {photoUrl ? (
                <img className="pet-detail-avatar pet-detail-photo" src={photoUrl} alt={`Photo of ${petRecord.name}`} />
              ) : (
                <PetIllustration species={petRecord.species_category} variant={petRecord.species_detail} className="pet-detail-avatar" />
              )}
              <p className="eyebrow">YOUR COMPANION</p>
              <h3>{petRecord.name}</h3>
              <p>{speciesLabels[petRecord.species_category] ?? petRecord.species_category}</p>
              <Link className="text-button" href="/pets">View all pets</Link>
            </Surface>
            <div className="feature-stack">
              <Surface className="surface-pad">
                <div className="surface-title-row"><div><h3>Profile details</h3><p>Information saved to this pet’s owner-managed profile.</p></div></div>
                <dl className="pet-detail-list">
                  <div><dt>Species</dt><dd>{speciesLabels[petRecord.species_category] ?? petRecord.species_category}</dd></div>
                  {petRecord.species_detail && <div><dt>Species detail</dt><dd>{petRecord.species_detail}</dd></div>}
                  {petRecord.breed && <div><dt>Breed</dt><dd>{petRecord.breed}</dd></div>}
                  {petRecord.date_of_birth && <div><dt>Date of birth</dt><dd>{formatDate(petRecord.date_of_birth)}</dd></div>}
                  {petRecord.sex && <div><dt>Sex</dt><dd>{sexLabels[petRecord.sex] ?? petRecord.sex}</dd></div>}
                  {petRecord.notes && <div className="pet-detail-notes"><dt>Notes</dt><dd>{petRecord.notes}</dd></div>}
                </dl>
              </Surface>
              <BackendNotice title="Healthcare records are not connected yet">
                The current pet schema stores profile details only. Medical history, vaccinations, medication, reminders, and attachments need separate backend support before records can appear here.
              </BackendNotice>
              <Link className="quick-link" href="/healthcare"><Icon name="health" />Open Healthcare overview<Icon name="chevron" className="quick-link-arrow" /></Link>
            </div>
          </div>
        </>
      )}
    </ApplicationShell>
  );
}
