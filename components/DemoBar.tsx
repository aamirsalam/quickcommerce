import { getSellers } from '@/lib/commerce';
import { copy } from '@/lib/copy';
import { serializeRole } from '@/lib/role';
import { getRole } from '@/lib/session';
import { DemoBarForm } from './DemoBarForm';

export async function DemoBar() {
  const [role, sellers] = await Promise.all([getRole(), getSellers()]);
  const options = [
    { value: 'shopper', label: copy.demo.shopper },
    ...sellers.map((s) => ({
      value: serializeRole({ role: 'seller', sellerId: s.id }),
      label:
        s.status === 'approved' ? `Seller: ${s.businessName}`
        : `Seller: ${s.businessName} (${s.status === 'pending' ? copy.demo.statusPending : copy.demo.statusRejected})`,
    })),
    { value: 'admin', label: copy.demo.admin },
  ];
  return <DemoBarForm options={options} current={serializeRole(role)} />;
}
