import type { PetistaRole } from '@petista/authentication';
import { cookies } from 'next/headers';

export default async function RoleSwitcher({ roles }: { roles: PetistaRole[] }) {
  const cookieStore = await cookies();
  const selected = cookieStore.get('petista_experience')?.value;
  return <form action="/auth/experience" method="post" className="role-switcher" aria-label="Switch experience">
    <label htmlFor="petista-experience">Experience</label>
    <select id="petista-experience" name="experience" defaultValue={selected === 'provider' && roles.includes('provider') ? 'provider' : 'owner'}>
      <option value="owner">Owner</option>
      {roles.includes('provider') && <option value="provider">Provider</option>}
    </select>
    <button type="submit">Switch</button>
  </form>;
}
