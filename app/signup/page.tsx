import type { Metadata } from 'next';
import { DemoAuthForm } from '@/components/DemoAuthForm';

export const metadata: Metadata = { title: 'Create an account' };

export default function SignUpPage() {
  return (
    <div className="container page">
      <h1 className="page-title">Create an account</h1>
      <DemoAuthForm mode="signup" />
    </div>
  );
}
