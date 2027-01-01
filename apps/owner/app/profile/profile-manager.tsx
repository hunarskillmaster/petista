'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { deleteAddressAction, saveAddressAction, updateProfileAction, type AddressInput, type AddressRecord } from './actions';
import Icon from '../ui/petista-icon';
import { PageHeader, Surface } from '../ui/page-ui';

const emptyAddress: AddressInput = {
  label: '',
  line1: '',
  line2: '',
  city: '',
  region: '',
  postal_code: '',
  country: '',
};

export default function ProfileManager({
  initialDisplayName,
  email,
  avatarUrl,
  initialAddresses,
}: {
  initialDisplayName: string;
  email: string;
  avatarUrl: string | null;
  initialAddresses: AddressRecord[];
}) {
  const [displayName, setDisplayName] = useState(initialDisplayName);
  const [nameInput, setNameInput] = useState(initialDisplayName);
  const [addresses, setAddresses] = useState(initialAddresses);
  const [addressForm, setAddressForm] = useState<AddressInput>(emptyAddress);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const mutationInProgress = useRef(false);
  const initials = displayName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'P';
  const completion = [Boolean(displayName.trim()), Boolean(avatarUrl), addresses.length > 0].filter(Boolean).length;

  async function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutationInProgress.current) return;
    mutationInProgress.current = true;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const result = await updateProfileAction(nameInput);
      if ('error' in result) {
        setError(result.error);
        return;
      }
      setDisplayName(result.data.display_name);
      setNameInput(result.data.display_name);
      setNotice('Your profile has been updated.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not update your profile.');
    } finally {
      mutationInProgress.current = false;
      setBusy(false);
    }
  }

  function beginAddAddress() {
    if (mutationInProgress.current) return;
    setAddressForm(emptyAddress);
    setEditingAddressId(null);
    setShowAddressForm(true);
    setError('');
    setNotice('');
  }

  function beginEditAddress(address: AddressRecord) {
    if (mutationInProgress.current) return;
    setAddressForm({
      label: address.label,
      line1: address.line1,
      line2: address.line2 ?? '',
      city: address.city,
      region: address.region ?? '',
      postal_code: address.postal_code,
      country: address.country,
    });
    setEditingAddressId(address.id);
    setShowAddressForm(true);
    setError('');
    setNotice('');
  }

  async function saveAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutationInProgress.current) return;
    mutationInProgress.current = true;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const result = await saveAddressAction(addressForm, editingAddressId ?? undefined);
      if ('error' in result) {
        setError(result.error);
        return;
      }
      setAddresses((current) => editingAddressId
        ? current.map((address) => address.id === result.data.id ? result.data : address)
        : [result.data, ...current]);
      setShowAddressForm(false);
      setAddressForm(emptyAddress);
      setEditingAddressId(null);
      setNotice(editingAddressId ? 'Address updated.' : 'Address added.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not save this address.');
    } finally {
      mutationInProgress.current = false;
      setBusy(false);
    }
  }

  async function deleteAddress(address: AddressRecord) {
    if (mutationInProgress.current) return;
    if (!window.confirm(`Delete the ${address.label.toLowerCase()} address? This cannot be undone.`)) return;
    mutationInProgress.current = true;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const result = await deleteAddressAction(address.id);
      if ('error' in result) {
        setError(result.error);
        return;
      }
      setAddresses((current) => current.filter((item) => item.id !== address.id));
      if (editingAddressId === address.id) {
        setShowAddressForm(false);
        setEditingAddressId(null);
        setAddressForm(emptyAddress);
      }
      setNotice('Address deleted.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not delete this address.');
    } finally {
      mutationInProgress.current = false;
      setBusy(false);
    }
  }

  function updateAddressField(field: keyof AddressInput, value: string) {
    setAddressForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <>
      <PageHeader
        eyebrow="YOUR ACCOUNT"
        title="My profile"
        description="Manage your personal details and the addresses saved to your account."
      />
      {error && <p className="inline-notice error" role="alert">{error}</p>}
      {notice && <p className="inline-notice" role="status">{notice}</p>}

      <div className="feature-layout">
        <div className="feature-stack">
          <Surface className="surface-pad">
            <div className="surface-title-row"><div><h3>Personal information</h3><p>Your profile is private to your authenticated account.</p></div></div>
            <div className="profile-summary">
              <span className="avatar">{avatarUrl ? <img src={avatarUrl} alt="" /> : initials}</span>
              <div><h3>{displayName}</h3><p>{email}</p></div>
            </div>
            <form onSubmit={saveName} className="profile-edit-form">
              <label className="field">Full name
                <input value={nameInput} onChange={(event) => setNameInput(event.target.value)} disabled={busy} maxLength={100} required />
              </label>
              <label className="field">Email address
                <input value={email} readOnly disabled={busy} aria-describedby="email-hint" />
                <span className="field-hint" id="email-hint">Email changes are managed through account authentication.</span>
              </label>
              <div className="form-actions"><button className="petista-button petista-button-primary" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button></div>
            </form>
          </Surface>

          <Surface className="surface-pad">
            <div className="surface-title-row">
              <div><h3>Saved addresses</h3><p>Addresses associated with your account.</p></div>
              {!showAddressForm && <button className="petista-button petista-button-secondary" type="button" disabled={busy} onClick={beginAddAddress}><Icon name="plus" />Add address</button>}
            </div>
            {addresses.length ? (
              <div className="address-list">
                {addresses.map((address) => (
                  <article className="address-card" key={address.id}>
                    <div>
                      <h4>{address.label}</h4>
                      <p>{address.line1}{address.line2 ? `, ${address.line2}` : ''}<br />{address.city}{address.region ? `, ${address.region}` : ''} {address.postal_code}<br />{address.country}</p>
                    </div>
                    <div className="address-actions">
                      <button className="text-button" type="button" disabled={busy} onClick={() => beginEditAddress(address)}>Edit</button>
                      <button className="text-button danger" type="button" disabled={busy} onClick={() => void deleteAddress(address)}>Delete</button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="address-empty">
                <span className="empty-state-icon"><Icon name="map" /></span>
                <div><strong>No saved addresses</strong><p>Add an address if you want it available in your PETISTA account.</p></div>
              </div>
            )}
            {showAddressForm && (
              <form className="address-form" onSubmit={saveAddress}>
                <div className="surface-title-row"><div><h3>{editingAddressId ? 'Edit address' : 'Add an address'}</h3><p>Fields are saved to your account’s existing address record.</p></div></div>
                <div className="form-grid">
                  <label className="field">Address label<input value={addressForm.label} onChange={(event) => updateAddressField('label', event.target.value)} disabled={busy} maxLength={60} required placeholder="Home, work…" /></label>
                  <label className="field">Country<input value={addressForm.country} onChange={(event) => updateAddressField('country', event.target.value)} disabled={busy} minLength={2} maxLength={80} required /></label>
                  <label className="field full-field">Address line 1<input value={addressForm.line1} onChange={(event) => updateAddressField('line1', event.target.value)} disabled={busy} maxLength={200} required autoComplete="address-line1" /></label>
                  <label className="field full-field">Address line 2 <span className="field-hint">Optional</span><input value={addressForm.line2} onChange={(event) => updateAddressField('line2', event.target.value)} disabled={busy} maxLength={200} autoComplete="address-line2" /></label>
                  <label className="field">City<input value={addressForm.city} onChange={(event) => updateAddressField('city', event.target.value)} disabled={busy} maxLength={120} required autoComplete="address-level2" /></label>
                  <label className="field">Region / state <span className="field-hint">Optional</span><input value={addressForm.region} onChange={(event) => updateAddressField('region', event.target.value)} disabled={busy} autoComplete="address-level1" /></label>
                  <label className="field">Postal code<input value={addressForm.postal_code} onChange={(event) => updateAddressField('postal_code', event.target.value)} disabled={busy} maxLength={30} required autoComplete="postal-code" /></label>
                </div>
                <div className="form-actions">
                  <button className="petista-button petista-button-secondary" type="button" disabled={busy} onClick={() => { if (mutationInProgress.current) return; setShowAddressForm(false); setEditingAddressId(null); }}>Cancel</button>
                  <button className="petista-button petista-button-primary" type="submit" disabled={busy}>{busy ? 'Saving…' : editingAddressId ? 'Save address' : 'Add address'}</button>
                </div>
              </form>
            )}
          </Surface>
        </div>

        <aside className="feature-stack">
          <Surface className="surface-pad">
            <div className="surface-title-row"><div><h3>Profile completion</h3><p>Based only on fields available in your current profile.</p></div></div>
            <div className="completion-meter" role="progressbar" aria-label="Profile information completeness" aria-valuemin={0} aria-valuemax={3} aria-valuenow={completion}><span style={{ width: `${(completion / 3) * 100}%` }} /></div>
            <div className="completion-list">
              <span className={`completion-item${displayName ? ' is-complete' : ''}`}><Icon name={displayName ? 'check' : 'user'} />Name added</span>
              <span className={`completion-item${avatarUrl ? ' is-complete' : ''}`}><Icon name={avatarUrl ? 'check' : 'user'} />Profile image {avatarUrl ? 'available' : 'not set'}</span>
              <span className={`completion-item${addresses.length ? ' is-complete' : ''}`}><Icon name={addresses.length ? 'check' : 'map'} />Saved address {addresses.length ? 'available' : 'not set'}</span>
            </div>
            {!avatarUrl && <p className="field-hint profile-capability-note">Profile image upload is unavailable because no storage integration is configured.</p>}
          </Surface>
          <Surface className="surface-pad">
            <div className="surface-title-row"><div><h3>Account security</h3><p>Keep access to your account protected.</p></div></div>
            <div className="quick-link-list">
              <Link className="quick-link" href="/forgot-password"><Icon name="lock" />Reset your password<Icon name="chevron" className="quick-link-arrow" /></Link>
              <Link className="quick-link" href="/settings"><Icon name="settings" />Account settings<Icon name="chevron" className="quick-link-arrow" /></Link>
            </div>
          </Surface>
        </aside>
      </div>
    </>
  );
}
