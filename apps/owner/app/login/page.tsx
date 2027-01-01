import type { Metadata } from 'next';
import { safeRedirectPath } from '../../auth-redirect';
import AuthForm from '../auth-form';
import AuthPage from '../auth-pages';

export const metadata: Metadata = { title: 'Sign in' };

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ verified?: string; verification?: string; next?: string }>;
}) {
  const params = await searchParams;
  const redirectTo = safeRedirectPath(params?.next) ?? '/dashboard';
  const initialNotice = params?.verified === '1'
    ? 'Your email is verified. Sign in to continue.'
    : params?.verification === 'expired'
      ? 'This verification link is invalid or expired. You can register again or return to sign in.'
      : '';

  return (
    <AuthPage title="Welcome back" description="Sign in to your PETISTA owner account.">
      <AuthForm initialNotice={initialNotice} redirectTo={redirectTo} />
    </AuthPage>
  );
}
