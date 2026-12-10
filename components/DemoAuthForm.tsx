'use client';

import Link from 'next/link';
import { useState } from 'react';

// Phase 1: nothing is sent or stored. Real sign-in arrives with Medusa in phase 2.
export function DemoAuthForm({ mode }: { mode: 'signin' | 'signup' }) {
  const [submitted, setSubmitted] = useState(false);
  const signup = mode === 'signup';
  return (
    <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
      {signup && (
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" className="input" autoComplete="name" />
        </div>
      )}
      <div className="field">
        <label htmlFor="login">Mobile number or email</label>
        <input id="login" name="login" className="input" autoComplete="username" inputMode="email" />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" className="input" autoComplete={signup ? 'new-password' : 'current-password'} aria-describedby={signup ? 'pw-help' : undefined} />
        {signup && <p id="pw-help" className="help">At least 8 characters.</p>}
      </div>
      <button type="submit" className="btn btn-primary">{signup ? 'Create account' : 'Sign in'}</button>
      <p role="status" className={submitted ? 'notice' : undefined}>
        {submitted && 'Accounts open when the store goes live. For now, use the Demo bar at the bottom to switch between shopper, seller and admin.'}
      </p>
      <p className="muted">
        {signup ? <>Already have an account? <Link href="/signin">Sign in</Link></> : <>New to Kora? <Link href="/signup">Create an account</Link></>}
      </p>
    </form>
  );
}
