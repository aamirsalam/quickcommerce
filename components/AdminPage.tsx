import type { ReactNode } from 'react';
import { AdminNav } from './AdminNav';
import { RoleGate } from './RoleGate';

/** Frame for every admin screen: role check, title, sub-navigation. */
export function AdminPage({ title, current, children }: { title: string; current: string; children: () => ReactNode | Promise<ReactNode> }) {
  return (
    <RoleGate allow={['admin']}>
      {async () => (
        <div className="container page">
          <h1 className="page-title">{title}</h1>
          <AdminNav current={current} />
          {await children()}
        </div>
      )}
    </RoleGate>
  );
}
