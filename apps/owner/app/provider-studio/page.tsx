import { redirect } from 'next/navigation';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';
import UnifiedNav from '../unified-nav';
import RoleSwitcher from '../role-switcher';

export const dynamic = 'force-dynamic';

export default async function ProviderStudio() {
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) redirect('/login');
  if (!roles.includes('provider')) redirect('/dashboard');
  return <main className="shell">
    <header className="nav"><strong className="brand">PETISTA</strong><a href="/dashboard">Owner workspace</a><RoleSwitcher roles={roles}/></header>
    <UnifiedNav provider />
    <section className="container">
      <p className="eyebrow">PROVIDER STUDIO</p>
      <h1>Provider workspace</h1>
      <p>Verified provider functionality is available from this unified account.</p>
      <div className="dashboard-grid">
        <section className="card"><h2>Appointments</h2><p>Provider booking workflows are pending integration.</p></section>
        <section className="card"><h2>Services</h2><p>Service and pricing management is pending integration.</p></section>
        <section className="card"><h2>Business overview</h2><p>Business metrics are pending integration.</p></section>
      </div>
    </section>
  </main>;
}
