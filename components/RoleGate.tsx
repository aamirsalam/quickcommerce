import type { ReactNode } from 'react';
import { copy } from '@/lib/copy';
import type { DemoRole } from '@/lib/role';
import { getRole } from '@/lib/session';

/** Renders children only for the allowed demo roles. Phase 2 replaces this with real auth. */
export async function RoleGate({ allow, children }: { allow: DemoRole['role'][]; children: (role: DemoRole) => ReactNode | Promise<ReactNode> }) {
  const role = await getRole();
  if (!allow.includes(role.role)) {
    return (
      <div className="container page">
        <p className="notice measure">{allow.includes('admin') ? copy.gate.admin : copy.gate.seller}</p>
      </div>
    );
  }
  return <>{await children(role)}</>;
}
