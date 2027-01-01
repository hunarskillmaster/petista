import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionRoles } from '@petista/authentication';
import { createServerSupabaseClient } from '@petista/database/server';

export async function POST(request: Request) {
  const form = await request.formData();
  const requested = String(form.get('experience') ?? '');
  const supabase = await createServerSupabaseClient();
  const { user, roles, error } = await getSessionRoles(supabase);
  if (error || !user) return NextResponse.redirect(new URL('/login', request.url), { status: 303 });
  if (requested !== 'owner' && requested !== 'provider') {
    return NextResponse.redirect(new URL('/dashboard', request.url), { status: 303 });
  }
  if (requested === 'provider' && !roles.includes('provider')) {
    return NextResponse.redirect(new URL('/provider-onboarding', request.url), { status: 303 });
  }
  const cookieStore = await cookies();
  cookieStore.set('petista_experience', requested, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' });
  return NextResponse.redirect(new URL(requested === 'provider' ? '/provider-studio' : '/dashboard', request.url), { status: 303 });
}
