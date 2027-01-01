'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { createClient } from '@petista/database/client';

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim();
    try {
      const { error: resetError } = await createClient().auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (resetError) throw resetError;
      setSent(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not send a recovery email.');
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return <p className="auth-feedback" role="status">If an account exists for that address, password recovery instructions have been sent.</p>;
  }

  return (
    <>
      <form className="auth-form" onSubmit={submit}>
        <label className="auth-field">Email address<input name="email" type="email" autoComplete="email" required /></label>
        {error && <p className="auth-feedback error" role="alert">{error}</p>}
        <button className="petista-button petista-button-primary" type="submit" disabled={loading}>
          {loading ? 'Sending…' : 'Send recovery email'}
        </button>
      </form>
      <div className="auth-link-row"><Link href="/login">Back to sign in</Link></div>
    </>
  );
}

export function ResetPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const form = new FormData(event.currentTarget);
    const password = String(form.get('password') ?? '');
    if (password !== String(form.get('confirm_password') ?? '')) {
      setError('Your passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const { error: updateError } = await createClient().auth.updateUser({ password });
      if (updateError) throw updateError;
      setSuccess(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not update your password.');
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="auth-feedback" role="status">
        Your password has been updated. <Link href="/login">Sign in</Link>
      </div>
    );
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <label className="auth-field">New password<input name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
      <label className="auth-field">Confirm new password<input name="confirm_password" type="password" autoComplete="new-password" minLength={8} required /></label>
      {error && <p className="auth-feedback error" role="alert">{error}</p>}
      <button className="petista-button petista-button-primary" type="submit" disabled={loading}>
        {loading ? 'Updating…' : 'Update password'}
      </button>
    </form>
  );
}
