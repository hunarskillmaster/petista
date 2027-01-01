'use client';

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@petista/database/client';
import styles from './pets.module.css';
import PetIllustration from './pet-illustration';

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

type PetManagerProps = {
  initialPets: Pet[];
  speciesLabels: Record<string, string>;
  sexLabels: Record<string, string>;
  startWithForm?: boolean;
  initialEditingId?: string;
  returnToOnboarding?: boolean;
};

type PetFormState = {
  name: string;
  species_category: string;
  species_detail: string;
  breed: string;
  breedIsCustom: boolean;
  date_of_birth: string;
  sex: string;
  notes: string;
};

const emptyForm: PetFormState = {
  name: '',
  species_category: '',
  species_detail: '',
  breed: '',
  breedIsCustom: false,
  date_of_birth: '',
  sex: '',
  notes: '',
};

const speciesOptions = [
  ['dog', 'Dogs'],
  ['cat', 'Cats'],
  ['bird', 'Birds'],
  ['reptile', 'Reptiles'],
  ['fish', 'Fish'],
  ['small_mammal', 'Small mammals'],
  ['amphibian', 'Amphibians'],
  ['other_exotic', 'Other / exotic'],
] as const;

const breedOptions: Record<string, string[]> = {
  dog: [
    'Labrador Retriever',
    'Golden Retriever',
    'German Shepherd',
    'Beagle',
    'Pug',
    'Pomeranian',
    'Shih Tzu',
    'Indian Pariah',
  ],
  cat: ['Persian', 'Siamese', 'Maine Coon', 'Bengal', 'British Shorthair', 'Indian Domestic'],
  bird: ['Budgerigar', 'Cockatiel', 'Lovebird', 'Parrot'],
  reptile: ['Bearded Dragon', 'Leopard Gecko', 'Turtle'],
  fish: ['Betta', 'Goldfish', 'Guppy', 'Molly'],
  small_mammal: ['Rabbit', 'Guinea Pig', 'Hamster', 'Chinchilla'],
  amphibian: ['Axolotl', 'Tree Frog', 'Newt'],
  other_exotic: [],
};

const otherBreedValue = '__other__';

const sexOptions = [
  ['', 'Not specified'],
  ['male', 'Male'],
  ['female', 'Female'],
  ['unknown', 'Unknown'],
  ['not_specified', 'Not specified'],
] as const;

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function petToForm(pet: Pet): PetFormState {
  const options = breedOptions[pet.species_category] ?? [];
  return {
    name: pet.name,
    species_category: pet.species_category,
    species_detail: pet.species_detail ?? '',
    breed: pet.breed ?? '',
    breedIsCustom: Boolean(pet.breed && !options.includes(pet.breed)),
    date_of_birth: pet.date_of_birth ?? '',
    sex: pet.sex ?? '',
    notes: pet.notes ?? '',
  };
}

function validateForm(form: PetFormState) {
  const name = form.name.trim();
  const speciesDetail = form.species_detail.trim();
  const breed = form.breed.trim();
  const notes = form.notes.trim();

  if (!name || name.length > 100) {
    return 'Pet name is required and must be 100 characters or fewer.';
  }
  if (!speciesOptions.some(([value]) => value === form.species_category)) {
    return 'Choose a valid species category.';
  }
  if (speciesDetail.length > 100) {
    return 'Species detail must be 100 characters or fewer.';
  }
  if (breed.length > 100) {
    return 'Breed must be 100 characters or fewer.';
  }
  if (notes.length > 2000) {
    return 'Notes must be 2,000 characters or fewer.';
  }
  if (form.sex && !sexOptions.some(([value]) => value === form.sex)) {
    return 'Choose a valid sex option.';
  }
  return null;
}

export default function PetManager({
  initialPets,
  speciesLabels,
  sexLabels,
  startWithForm = false,
  initialEditingId,
  returnToOnboarding = false,
}: PetManagerProps) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const initialPet = initialPets.find((pet) => pet.id === initialEditingId);
  const [pets, setPets] = useState(initialPets);
  const [form, setForm] = useState<PetFormState>(initialPet ? petToForm(initialPet) : emptyForm);
  const [editingId, setEditingId] = useState<string | null>(initialPet?.id ?? null);
  const [showForm, setShowForm] = useState(startWithForm || Boolean(initialPet));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const mutationInProgress = useRef(false);

  useEffect(() => {
    if (!selectedPhoto) {
      setPhotoPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(selectedPhoto);
    setPhotoPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedPhoto]);

  useEffect(() => {
    setPets(initialPets);
  }, [initialPets]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setSelectedPhoto(null);
  }

  function openAddForm() {
    if (mutationInProgress.current) return;
    resetForm();
    setShowForm(true);
    setMessage('');
    setError('');
  }

  function openEditForm(pet: Pet) {
    if (mutationInProgress.current) return;
    setSelectedPhoto(null);
    setForm(petToForm(pet));
    setEditingId(pet.id);
    setShowForm(true);
    setMessage('');
    setError('');
  }

  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choose a JPEG, PNG, or WebP image.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError('Choose an image no larger than 4 MB.');
      return;
    }
    setError('');
    setSelectedPhoto(file);
  }

  async function savePet(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutationInProgress.current) return;
    mutationInProgress.current = true;
    setBusy(true);
    setMessage('');
    setError('');

    try {
      const validationError = validateForm(form);
      if (validationError) {
        setError(validationError);
        return;
      }

      const payload = {
        name: form.name.trim(),
        species_category: form.species_category,
        species_detail: form.species_detail.trim() || null,
        breed: form.breed.trim() || null,
        date_of_birth: form.date_of_birth || null,
        sex: form.sex || null,
        notes: form.notes.trim() || null,
      };

      const result = editingId
        ? await supabase
            .from('pets')
            .update(payload)
            .eq('id', editingId)
            .select('id,name,species_category,species_detail,breed,date_of_birth,sex,notes,photo_path')
            .single()
        : await supabase
            .from('pets')
            .insert(payload)
            .select('id,name,species_category,species_detail,breed,date_of_birth,sex,notes,photo_path')
            .single();

      if (result.error) {
        setError(result.error.message || 'We could not save this pet.');
        return;
      }

      const savedPetData = result.data as Omit<Pet, 'photoUrl'>;
      const savedPet: Pet = {
        ...savedPetData,
        photoUrl: pets.find((pet) => pet.id === savedPetData.id)?.photoUrl ?? null,
      };
      setPets((current) => editingId
        ? current.map((pet) => pet.id === editingId ? savedPet : pet)
        : [savedPet, ...current]);

      if (!editingId) setEditingId(savedPet.id);

      let photoCleanupWarning = false;
      let photoPreviewWarning = false;
      if (selectedPhoto) {
        const photoForm = new FormData();
        photoForm.set('photo', selectedPhoto);
        let photoResponse: Response;
        try {
          photoResponse = await fetch(`/api/pets/${encodeURIComponent(savedPet.id)}/photo`, {
            method: 'POST',
            body: photoForm,
          });
        } catch {
          setError('Pet details were saved, but the photo save could not be confirmed. Refresh before retrying.');
          router.refresh();
          return;
        }

        const photoResult = await photoResponse.json().catch(() => null) as {
          error?: string;
          photoPath?: string;
          photoUrl?: string | null;
          cleanupWarning?: boolean;
          previewWarning?: boolean;
        } | null;
        if (!photoResponse.ok) {
          setError(photoResult?.error || 'Pet details were saved, but the photo could not be saved.');
          router.refresh();
          return;
        }

        const savedPhotoPet = {
          ...savedPet,
          photo_path: photoResult?.photoPath ?? savedPet.photo_path,
          photoUrl: photoResult?.photoUrl ?? null,
        };
        setPets((current) => current.map((pet) => pet.id === savedPet.id ? savedPhotoPet : pet));
        photoCleanupWarning = Boolean(photoResult?.cleanupWarning);
        photoPreviewWarning = Boolean(photoResult?.previewWarning);
      }

      const saveMessage = editingId ? 'Pet updated.' : 'Pet added.';
      const warnings = [
        photoCleanupWarning ? 'Previous photo cleanup is pending.' : '',
        photoPreviewWarning ? 'The photo was saved, but its preview could not be loaded. Refresh the page.' : '',
      ].filter(Boolean);
      setMessage([saveMessage, ...warnings].join(' '));
      setShowForm(false);
      resetForm();
      const returnHref = returnToOnboarding && !editingId ? '/onboarding?step=3&pet=added' : '/pets';
      router.replace(returnHref);
      if (returnHref === '/pets') router.refresh();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'We could not save this pet.');
    } finally {
      mutationInProgress.current = false;
      setBusy(false);
    }
  }

  async function deletePet(pet: Pet) {
    if (mutationInProgress.current) return;
    const confirmed = window.confirm(`Delete ${pet.name}? This cannot be undone.`);
    if (!confirmed) return;

    mutationInProgress.current = true;
    setBusy(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch(`/api/pets/${encodeURIComponent(pet.id)}`, { method: 'DELETE' });
      const result = await response.json().catch(() => null) as {
        error?: string;
        cleanupWarning?: boolean;
      } | null;

      if (!response.ok) {
        setError(result?.error || 'We could not delete this pet.');
        return;
      }

      setPets((current) => current.filter((item) => item.id !== pet.id));
      setMessage(result?.cleanupWarning
        ? `${pet.name} was deleted, but photo cleanup is pending.`
        : `${pet.name} was deleted.`);
      router.refresh();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'We could not delete this pet.');
      router.refresh();
    } finally {
      mutationInProgress.current = false;
      setBusy(false);
    }
  }

  async function removeSavedPhoto() {
    const pet = pets.find((item) => item.id === editingId);
    if (!pet?.photo_path || mutationInProgress.current) return;
    if (!window.confirm(`Remove the saved photo for ${pet.name}?`)) return;

    mutationInProgress.current = true;
    setBusy(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch(`/api/pets/${encodeURIComponent(pet.id)}/photo`, { method: 'DELETE' });
      const result = await response.json().catch(() => null) as {
        error?: string;
        cleanupWarning?: boolean;
      } | null;

      if (!response.ok) {
        setError(result?.error || 'The saved photo could not be removed.');
        router.refresh();
        return;
      }

      setPets((current) => current.map((item) => item.id === pet.id
        ? { ...item, photo_path: null, photoUrl: null }
        : item));
      setMessage(result?.cleanupWarning ? 'Photo removed. Storage cleanup is pending.' : 'Photo removed.');
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'The photo removal could not be confirmed.');
      router.refresh();
    } finally {
      mutationInProgress.current = false;
      setBusy(false);
    }
  }

  const editingPet = pets.find((pet) => pet.id === editingId);
  const savedPhotoPreviewUrl = selectedPhoto ? null : editingPet?.photoUrl ?? null;

  return (
    <section>
      <div className={styles.actionBar}>
        <button className="button" type="button" onClick={openAddForm} disabled={busy}>
          Add pet
        </button>
      </div>

      {message && (
        <p className={styles.successMessage} role="status">{message}</p>
      )}
      {error && (
        <p className={styles.errorMessage} role="alert">{error}</p>
      )}

      {showForm && (
        <section className={styles.formCard} aria-labelledby="pet-form-title">
          <div className={styles.formHeading}>
            <div>
              <p className={styles.eyebrow}>PET PROFILE</p>
              <h2 id="pet-form-title">{editingId ? 'Edit pet' : 'Add pet'}</h2>
            </div>
            <button
              className="button secondary"
              type="button"
              disabled={busy}
              onClick={() => {
                if (mutationInProgress.current) return;
                setShowForm(false);
                resetForm();
                router.replace(returnToOnboarding ? '/onboarding?step=2' : '/pets');
              }}
            >
              Cancel
            </button>
          </div>

          <form className={styles.petForm} onSubmit={savePet}>
            <section className={`${styles.fullField} ${styles.photoSection}`} aria-labelledby="pet-photo-title">
              <div className={styles.photoPreviewFrame}>
                {photoPreviewUrl ? (
                  <img className={styles.photoPreview} src={photoPreviewUrl} alt={`Photo preview of ${form.name || 'your pet'}`} />
                ) : savedPhotoPreviewUrl ? (
                  <img className={styles.photoPreview} src={savedPhotoPreviewUrl} alt={`Saved photo of ${form.name || 'your pet'}`} />
                ) : (
                  <PetIllustration species={form.species_category} variant={form.species_detail} className={styles.photoIllustration} />
                )}
              </div>
              <div className={styles.photoControls}>
                <h3 id="pet-photo-title">Pet photo (optional)</h3>
                <label>
                  Choose a photo
                  <input type="file" accept="image/jpeg,image/png,image/webp" onChange={choosePhoto} disabled={busy} />
                </label>
                {selectedPhoto && (
                  <button className="button secondary" type="button" disabled={busy} onClick={() => setSelectedPhoto(null)}>
                    {editingPet?.photo_path ? 'Use saved photo' : 'Use illustration'}
                  </button>
                )}
                {!selectedPhoto && editingPet?.photo_path && (
                  <button className="button secondary" type="button" disabled={busy} onClick={() => void removeSavedPhoto()}>
                    Remove saved photo
                  </button>
                )}
                <p className={styles.fieldHint}>
                  JPEG, PNG, or WebP. Maximum file size: 4 MB. Photos are re-encoded before private storage.
                </p>
              </div>
            </section>

            <label>
              Name
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                disabled={busy}
                maxLength={100}
                required
                autoComplete="off"
              />
            </label>

            <label>
              Species category
              <select
                value={form.species_category}
                onChange={(event) => {
                  const species = event.target.value;
                  const nextBreeds = breedOptions[species] ?? [];
                  setForm((current) => {
                    const previousBreeds = breedOptions[current.species_category] ?? [];
                    const keepBreed = current.breedIsCustom || nextBreeds.includes(current.breed);
                    const wasListedBreed = previousBreeds.includes(current.breed);
                    return {
                      ...current,
                      species_category: species,
                      breed: wasListedBreed && !nextBreeds.includes(current.breed) ? '' : current.breed,
                      breedIsCustom: current.breedIsCustom || (!wasListedBreed && keepBreed),
                    };
                  });
                }}
                disabled={busy}
                required
              >
                <option value="">Choose a species</option>
                {speciesOptions.map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>

            <label>
              Species detail
              <input
                value={form.species_detail}
                onChange={(event) => setForm({ ...form, species_detail: event.target.value })}
                disabled={busy}
                maxLength={100}
                placeholder="Example: mixed breed or species variety"
              />
            </label>

            <div className={styles.breedFields}>
              <label htmlFor="pet-breed">Breed (optional)</label>
              <select
                id="pet-breed"
                value={form.breedIsCustom ? otherBreedValue : form.breed}
                onChange={(event) => {
                  const value = event.target.value;
                  setForm((current) => ({
                    ...current,
                    breed: value === otherBreedValue ? (current.breedIsCustom ? current.breed : '') : value,
                    breedIsCustom: value === otherBreedValue,
                  }));
                }}
                disabled={busy || !form.species_category}
                aria-describedby="pet-breed-hint"
              >
                <option value="">Choose a breed</option>
                {(breedOptions[form.species_category] ?? []).map((breed) => (
                  <option key={breed} value={breed}>{breed}</option>
                ))}
                <option value={otherBreedValue}>Other</option>
              </select>
              <span id="pet-breed-hint" className={styles.fieldHint}>
                Choose a breed for the selected species, or enter one not listed.
              </span>
              {form.breedIsCustom && (
                <label htmlFor="pet-custom-breed">
                  Custom breed
                  <input
                    id="pet-custom-breed"
                    value={form.breed}
                    onChange={(event) => setForm((current) => ({ ...current, breed: event.target.value }))}
                    disabled={busy}
                    maxLength={100}
                    autoComplete="off"
                  />
                </label>
              )}
            </div>

            <label>
              Date of birth
              <input
                type="date"
                value={form.date_of_birth}
                onChange={(event) => setForm({ ...form, date_of_birth: event.target.value })}
                disabled={busy}
              />
            </label>

            <label>
              Sex
              <select
                value={form.sex}
                onChange={(event) => setForm({ ...form, sex: event.target.value })}
                disabled={busy}
              >
                {sexOptions.map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>

            <label className={styles.fullField}>
              Notes
              <textarea
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
                disabled={busy}
                maxLength={2000}
                rows={5}
              />
            </label>

            <div className={styles.formActions}>
              <button className="button" type="submit" disabled={busy}>
                {busy ? 'Saving…' : editingId ? 'Save changes' : 'Add pet'}
              </button>
            </div>
          </form>
        </section>
      )}

      {pets.length === 0 ? (
        <section className={styles.stateCard}>
          <div className={styles.emptyIcon} aria-hidden="true">P</div>
          <h2>No pets yet</h2>
          <p>Add your first pet profile.</p>
        </section>
      ) : (
        <section className={styles.petGrid} aria-label="Your pets">
          {pets.map((pet) => (
            <article className={styles.petCard} key={pet.id}>
              <div className={styles.petHeader}>
                {pet.photoUrl ? (
                  <img className={`${styles.petAvatar} ${styles.petPhotoAvatar}`} src={pet.photoUrl} alt={`Photo of ${pet.name}`} />
                ) : (
                  <PetIllustration species={pet.species_category} variant={pet.species_detail} className={styles.petAvatar} />
                )}
                <div>
                  <h2>{pet.name}</h2>
                  <p>{speciesLabels[pet.species_category] ?? pet.species_category}</p>
                </div>
              </div>

              <dl className={styles.petDetails}>
                {pet.species_detail && (
                  <>
                    <dt>Species detail</dt>
                    <dd>{pet.species_detail}</dd>
                  </>
                )}
                {pet.breed && (
                  <>
                    <dt>Breed</dt>
                    <dd>{pet.breed}</dd>
                  </>
                )}
                {pet.date_of_birth && (
                  <>
                    <dt>Date of birth</dt>
                    <dd>{formatDate(pet.date_of_birth)}</dd>
                  </>
                )}
                {pet.sex && (
                  <>
                    <dt>Sex</dt>
                    <dd>{sexLabels[pet.sex] ?? pet.sex}</dd>
                  </>
                )}
                {pet.notes && (
                  <>
                    <dt>Notes</dt>
                    <dd>{pet.notes}</dd>
                  </>
                )}
              </dl>

              <div className={styles.cardActions}>
                <Link className="button secondary" href={`/pets/${pet.id}`}>
                  View profile
                </Link>
                <button
                  className="button secondary"
                  type="button"
                  disabled={busy}
                  onClick={() => openEditForm(pet)}
                >
                  Edit
                </button>
                <button
                  className={styles.deleteButton}
                  type="button"
                  disabled={busy}
                  onClick={() => void deletePet(pet)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </section>
  );
}
