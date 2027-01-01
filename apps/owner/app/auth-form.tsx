'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { createClient } from '@petista/database/client';

export default function AuthForm({
  register = false,
  initialNotice = '',
  redirectTo = '/dashboard',
}: {
  register?: boolean;
  initialNotice?: string;
  redirectTo?: string;
}) {
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(initialNotice);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setNotice('');
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');
    const displayName = String(form.get('name') ?? '').trim();
    const confirmPassword = String(form.get('confirm_password') ?? '');

    if (register && password !== confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }
    if (register && (displayName.length < 1 || displayName.length > 100)) {
      setError('Enter a name between 1 and 100 characters.');
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      if (register) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: displayName },
            emailRedirectTo: new URL('/auth/callback', window.location.origin).toString(),
          },
        });
        if (signUpError) throw signUpError;
        if (data.session) {
          window.location.assign('/onboarding');
        } else {
          setNotice('We sent a verification link to your email. Confirm your address, then sign in to continue.');
        }
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        if (!data.session) {
          setError('We could not establish your session. Please try signing in again.');
          return;
        }
        window.location.assign(redirectTo);
      }
    } catch (cause) {
      setError(register
        ? 'We could not complete registration. Check your details and try again.'
        : 'Sign-in failed. Check your email and password, then try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form className="auth-form" onSubmit={submit}>
        {register && (
          <label className="auth-field">
            Full name
            <input name="name" autoComplete="name" maxLength={100} required />
          </label>
        )}
        <label className="auth-field">
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="auth-field">
          Password
          <span className="password-wrap">
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={register ? 'new-password' : 'current-password'}
              minLength={8}
              required
            />
            <button className="password-toggle" type="button" onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </span>
        </label>
        {register && (
          <label className="auth-field">
            Confirm password
            <span className="password-wrap">
              <input
                name="confirm_password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                minLength={8}
                required
              />
              <button className="password-toggle" type="button" onClick={() => setShowPassword((value) => !value)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </span>
          </label>
        )}
        {error && <p className="auth-feedback error" role="alert">{error}</p>}
        {notice && (
          <p className="auth-feedback" role="status">
            {notice} {register && <Link href="/login">Go to sign in</Link>}
          </p>
        )}
        <button className="petista-button petista-button-primary" type="submit" disabled={loading}>
          {loading ? 'Please wait…' : register ? 'Create owner account' : 'Sign in'}
        </button>
      </form>
      <div className="auth-link-row">
        {register ? (
          <span>Already have an account? <Link href="/login">Sign in</Link></span>
        ) : (
          <>
            <Link href="/forgot-password">Forgot password?</Link>
            <span>New to PETISTA? <Link href="/register">Create account</Link></span>
          </>
        )}
      </div>
      <p className="auth-assurance">
        <span aria-hidden="true">✓</span>
        Your account uses PETISTA’s existing secure authentication and owner-only data policies.
      </p>
    </>
  );
}
