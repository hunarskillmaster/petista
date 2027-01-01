import { createServerClient, type CookieMethodsServer } from '@supabase/ssr';
import { cookies } from 'next/headers';
export async function createServerSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Supabase public environment variables are not configured.');
  const cookieStore = await cookies();
  const cookiesAdapter: CookieMethodsServer = {
    getAll: () => cookieStore.getAll(),
    setAll: (updates) => {
      try { updates.forEach(({ name, value, options }) => cookieStore.set(name, value, options)); }
      catch { /* Middleware refresh can be the only cookie writer. */ }
    },
  };
  return createServerClient(url, key, { cookies: cookiesAdapter });
}
