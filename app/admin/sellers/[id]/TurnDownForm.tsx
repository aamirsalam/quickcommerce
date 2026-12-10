'use client';

import { useActionState } from 'react';
import { Field } from '@/components/Field';
import { emptyForm } from '@/lib/form-state';
import { turnDown } from '../../actions';

export function TurnDownForm({ id, approved }: { id: string; approved: boolean }) {
  const [state, action, pending] = useActionState(turnDown, emptyForm);
  return (
    <form action={action} className="form" noValidate>
      <input type="hidden" name="id" value={id} />
      {state.error && <p className="notice notice-danger" role="alert">{state.error}</p>}
      <Field id="reason" label={approved ? 'Reason for removing approval' : 'Reason for turning down'} help="The seller will see this reason." error={state.fieldErrors?.reason}>
        {(a) => <textarea {...a} name="reason" className="textarea" defaultValue={state.values?.reason} maxLength={500} />}
      </Field>
      <div><button type="submit" className="btn btn-danger" disabled={pending}>{approved ? 'Remove approval' : 'Turn down'}</button></div>
    </form>
  );
}
