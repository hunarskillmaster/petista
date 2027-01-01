import type { Metadata } from 'next';
import AuthPage from '../auth-pages';
import { ForgotPasswordForm } from '../auth-recovery-form';

export const metadata: Metadata = { title: 'Password recovery' };

export default function ForgotPasswordPage() {
  return (
    <AuthPage title="Reset your password" description="We’ll send a secure recovery link to your email address.">
      <ForgotPasswordForm />
    </AuthPage>
  );
}
