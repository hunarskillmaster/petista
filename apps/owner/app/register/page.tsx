import type { Metadata } from 'next';
import AuthForm from '../auth-form';
import AuthPage from '../auth-pages';

export const metadata: Metadata = { title: 'Create an account' };

export default function RegisterPage() {
  return (
    <AuthPage title="Create your account" description="A thoughtful home for your pet profiles and care.">
      <AuthForm register />
    </AuthPage>
  );
}
