'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { saveAddressAction, updateProfileAction, type AddressInput } from '../profile/actions';
import Icon from '../ui/petista-icon';

const steps = ['Your profile', 'Your address', 'Add a pet', 'Preferences'];

export default function OnboardingFlow({
  initialName,
  hasAddress,
  initialStep = 0,
  petAdded = false,
}: {
  initialName: string;
  hasAddress: boolean;
  initialStep?: number;
  petAdded?: boolean;
}) {
  const [step, setStep] = useState(Math.min(Math.max(initialStep, 0), steps.length - 1));
  const [name, setName] = useState(initialName);
  const [address, setAddress] = useState<AddressInput>({
    label: '',
    line1: '',
    line2: '',
    city: '',
    region: '',
    postal_code: '',
    country: '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(petAdded ? 'Your pet profile was saved.' : '');
  const mutationInProgress = useRef(false);

  async function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutationInProgress.current) return;
    mutationInProgress.current = true;
    setBusy(true);
    setError('');
    try {
      const result = await updateProfileAction(name);
      if ('error' in result) {
        setError(result.error);
        return;
      }
      setName(result.data.display_name);
      setStep(1);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not save your profile.');
    } finally {
      mutationInProgress.current = false;
      setBusy(false);
    }
  }

  async function saveAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutationInProgress.current) return;
    mutationInProgress.current = true;
    setBusy(true);
    setError('');
    try {
      const result = await saveAddressAction(address);
      if ('error' in result) {
        setError(result.error);
        return;
      }
      setNotice('Your address was saved to your account.');
      setStep(2);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not save your address.');
    } finally {
      mutationInProgress.current = false;
      setBusy(false);
    }
  }

  function updateAddress(field: keyof AddressInput, value: string) {
    setAddress((current) => ({ ...current, [field]: value }));
  }

  return (
    <section className="onboarding-layout">
      <div className="onboarding-progress" aria-label="Account setup progress">
        {steps.map((label, index) => (
          <div className={`onboarding-step${index === step ? ' is-current' : ''}${index < step ? ' is-complete' : ''}`} key={label}>
            <span>{index < step ? <Icon name="check" /> : index + 1}</span>
            <small>{label}</small>
          </div>
        ))}
      </div>

      <div className="surface surface-pad onboarding-step-content">
        {error && <p className="inline-notice error" role="alert">{error}</p>}
        {notice && <p className="inline-notice" role="status">{notice}</p>}

        {step === 0 && (
          <>
            <p className="eyebrow">STEP 1 · YOUR PROFILE</p>
            <h2>Let’s make this space yours.</h2>
            <p className="page-description">Your name is saved to the profile connected to your authenticated account.</p>
            <form className="onboarding-form" onSubmit={saveName}>
              <label className="field">Full name<input value={name} onChange={(event) => setName(event.target.value)} disabled={busy} maxLength={100} required autoComplete="name" /></label>
              <div className="form-actions"><button className="petista-button petista-button-primary" disabled={busy}>{busy ? 'Saving…' : 'Continue'}</button></div>
            </form>
          </>
        )}

        {step === 1 && (
          <>
            <p className="eyebrow">STEP 2 · ADDRESS</p>
            <h2>{hasAddress ? 'Your address is already saved.' : 'Add a useful address, if you like.'}</h2>
            <p className="page-description">Address is optional and can be managed later from your profile.</p>
            {hasAddress ? (
              <div className="form-actions">
                <button className="petista-button petista-button-secondary" type="button" onClick={() => setStep(0)}>Back</button>
                <button className="petista-button petista-button-primary" type="button" onClick={() => setStep(2)}>Continue</button>
              </div>
            ) : (
              <form className="onboarding-form" onSubmit={saveAddress}>
                <div className="form-grid">
                  <label className="field">Address label<input value={address.label} onChange={(event) => updateAddress('label', event.target.value)} disabled={busy} maxLength={60} required placeholder="Home" /></label>
                  <label className="field">Country<input value={address.country} onChange={(event) => updateAddress('country', event.target.value)} disabled={busy} minLength={2} maxLength={80} required /></label>
                  <label className="field full-field">Address line 1<input value={address.line1} onChange={(event) => updateAddress('line1', event.target.value)} disabled={busy} maxLength={200} required /></label>
                  <label className="field full-field">Address line 2 <span className="field-hint">Optional</span><input value={address.line2} onChange={(event) => updateAddress('line2', event.target.value)} disabled={busy} maxLength={200} /></label>
                  <label className="field">City<input value={address.city} onChange={(event) => updateAddress('city', event.target.value)} disabled={busy} maxLength={120} required /></label>
                  <label className="field">Region <span className="field-hint">Optional</span><input value={address.region} onChange={(event) => updateAddress('region', event.target.value)} disabled={busy} /></label>
                  <label className="field">Postal code<input value={address.postal_code} onChange={(event) => updateAddress('postal_code', event.target.value)} disabled={busy} maxLength={30} required /></label>
                </div>
                <div className="form-actions">
                  <button className="petista-button petista-button-secondary" type="button" disabled={busy} onClick={() => setStep(2)}>Skip</button>
                  <button className="petista-button petista-button-primary" disabled={busy}>{busy ? 'Saving…' : 'Save and continue'}</button>
                </div>
              </form>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <p className="eyebrow">STEP 3 · YOUR PETS</p>
            <h2>Every companion belongs here.</h2>
            <p className="page-description">Create a profile for any of the supported pet categories. You can add more than one, now or later.</p>
            <div className="onboarding-species">
              <span>Dogs</span><span>Cats</span><span>Birds</span><span>Reptiles</span><span>Fish</span><span>Small mammals</span><span>Amphibians</span><span>Other exotic pets</span>
            </div>
            <div className="form-actions">
              <button className="petista-button petista-button-secondary" type="button" onClick={() => setStep(3)}>Skip for now</button>
              <Link className="petista-button petista-button-primary" href="/pets?add=1&next=onboarding"><Icon name="plus" />Add a pet</Link>
              <button className="petista-button petista-button-secondary" type="button" onClick={() => setStep(3)}>Continue</button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <p className="eyebrow">STEP 4 · PREFERENCES</p>
            <h2>You can set preferences later.</h2>
            <p className="page-description">Notification, language, and accessibility preferences are not yet supported by the current account schema, so there are no unsaved switches here.</p>
            <div className="form-actions"><Link className="petista-button petista-button-primary" href="/dashboard">Go to your workspace <Icon name="arrow" /></Link></div>
          </>
        )}
      </div>
    </section>
  );
}
