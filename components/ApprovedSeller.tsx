import Link from 'next/link';
import type { ReactNode } from 'react';
import { getSeller, type Seller } from '@/lib/commerce';
import { RoleGate } from './RoleGate';

/** Seller pages that need an approved profile. Pending and turned-down sellers get pointed to their overview. */
export function ApprovedSeller({ children }: { children: (seller: Seller) => ReactNode | Promise<ReactNode> }) {
  return (
    <RoleGate allow={['seller']}>
      {async (role) => {
        const seller = role.role === 'seller' ? await getSeller(role.sellerId) : null;
        if (seller?.status !== 'approved') {
          return (
            <div className="container page">
              <p className="notice measure">You can add and manage products once your seller profile is approved. <Link href="/seller">See your application</Link>.</p>
            </div>
          );
        }
        return children(seller);
      }}
    </RoleGate>
  );
}
