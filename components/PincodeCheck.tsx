'use client';

import { useState } from 'react';
import { copy } from '@/lib/copy';
import { checkDelivery, type DeliveryCheck } from '@/lib/delivery';
import s from './PincodeCheck.module.css';

export function PincodeCheck() {
  const [value, setValue] = useState('');
  const [result, setResult] = useState<DeliveryCheck | null>(null);
  const invalid = result?.status === 'invalid';
  return (
    <form className={s.form} onSubmit={(e) => { e.preventDefault(); setResult(checkDelivery(value)); }} noValidate>
      <label htmlFor="pincode" className={s.label}>{copy.pincode.label}</label>
      <div className={s.row}>
        <input id="pincode" className="input" inputMode="numeric" autoComplete="postal-code" maxLength={7} placeholder={copy.pincode.placeholder}
          value={value} onChange={(e) => { setValue(e.target.value); setResult(null); }}
          aria-invalid={invalid || undefined} aria-describedby="pincode-result" />
        <button type="submit" className="btn btn-secondary">{copy.pincode.check}</button>
      </div>
      <p id="pincode-result" role="status" className={invalid ? 'error' : result?.status === 'available' ? s.ok : 'muted'}>
        {result?.status === 'invalid' && copy.pincode.invalid}
        {result?.status === 'available' && copy.pincode.available(result.pincode)}
        {result?.status === 'unavailable' && copy.pincode.unavailable(result.pincode)}
      </p>
    </form>
  );
}
