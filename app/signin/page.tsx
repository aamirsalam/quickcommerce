import type { Metadata } from 'next';
import { DemoAuthForm } from '@/components/DemoAuthForm';

export const metadata: Metadata = { title: 'Sign in' };

export default function SignInPage() {
  return (
    <div className="container page">
      <h1 className="page-title">Sign in</h1>
      <DemoAuthForm mode="signin" />
    </div>
  );
}
