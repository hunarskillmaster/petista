import { redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import ApplicationShell from '../application-shell';
import PetManager from './pet-manager';
import { PageHeader } from '../ui/page-ui';

export const dynamic = 'force-dynamic';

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
  photoUrl: string | null;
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

export default async function PetsPage({
  searchParams,
}: {
  searchParams?: Promise<{ add?: string; edit?: string; next?: string }>;
}) {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error: sessionError } = await getSessionRoles(supabase);

  if (sessionError || !user) redirect('/login');
  if (!roles.includes('owner')) redirect('/provider-studio');
  const params = await searchParams;

  const [{ data: pets, error: petsError }, { data: profile }] = await Promise.all([
    supabase
      .from('pets')
      .select('id,name,species_category,species_detail,breed,date_of_birth,sex,notes,photo_path')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false }),
    supabase.from('profiles').select('display_name,avatar_url').eq('id', user.id).maybeSingle(),
  ]);
  const initialPets = await Promise.all((pets ?? []).map(async (pet) => {
    if (!pet.photo_path) return { ...pet, photoUrl: null };
    const { data, error } = await supabase.storage.from('pet-photos').createSignedUrl(pet.photo_path, 15 * 60);
    if (error) {
      console.error('Pet photo preview URL could not be created.', error);
      return { ...pet, photoUrl: null };
    }
    return { ...pet, photoUrl: data.signedUrl };
  }));
  const displayName = profile?.display_name?.trim() || user.email?.split('@')[0] || 'PETISTA owner';

  return (
    <ApplicationShell displayName={displayName} email={user.email ?? ''} avatarUrl={profile?.avatar_url ?? null} roles={roles}>
      <PageHeader eyebrow="YOUR COMPANIONS" title="My pets" description="A clear home for every pet connected to your account." />
      {petsError ? (
        <section className="surface surface-pad" role="alert">
          <p className="inline-notice error">We could not load your pets. Please refresh the page and try again.</p>
        </section>
      ) : (
          <PetManager
            initialPets={initialPets as Pet[]}
            speciesLabels={speciesLabels}
            sexLabels={sexLabels}
            startWithForm={params?.add === '1'}
            initialEditingId={params?.edit}
            returnToOnboarding={params?.next === 'onboarding'}
          />
      )}
    </ApplicationShell>
  );
}
