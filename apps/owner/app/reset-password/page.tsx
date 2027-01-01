import type { Metadata } from 'next';
import AuthPage from '../auth-pages';
import { ResetPasswordForm } from '../auth-recovery-form';

export const metadata: Metadata = { title: 'Choose a new password' };

export default function ResetPasswordPage() {
  return (
    <AuthPage title="Choose a new password" description="Set a new password for your PETISTA account.">
      <ResetPasswordForm />
    </AuthPage>
  );
}
