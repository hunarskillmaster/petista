import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@petista/database/server';

function redirectToLogin(request: Request, parameter: 'verified' | 'verification') {
  const destination = new URL('/login', request.url);
  destination.searchParams.set(parameter, parameter === 'verified' ? '1' : 'expired');
  return NextResponse.redirect(destination);
}

export async function GET(request: Request) {
  const callbackUrl = new URL(request.url);
  const code = callbackUrl.searchParams.get('code');
  const tokenHash = callbackUrl.searchParams.get('token_hash');
  const otpType = callbackUrl.searchParams.get('type');

  const supabase = await createServerSupabaseClient();
  let verificationFailed = false;
  if (code) {
    verificationFailed = Boolean((await supabase.auth.exchangeCodeForSession(code)).error);
  } else if (tokenHash && (otpType === 'signup' || otpType === 'email')) {
    verificationFailed = Boolean((await supabase.auth.verifyOtp({ token_hash: tokenHash, type: otpType })).error);
  } else {
    return redirectToLogin(request, 'verification');
  }

  if (verificationFailed) return redirectToLogin(request, 'verification');
  return redirectToLogin(request, 'verified');
}
