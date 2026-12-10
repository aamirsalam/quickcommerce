export type DemoRole = { role: 'shopper' } | { role: 'seller'; sellerId: string } | { role: 'admin' };

export const ROLE_COOKIE = 'demo_role';

export function parseRole(cookie: string | undefined): DemoRole {
  if (cookie === 'admin') return { role: 'admin' };
  if (cookie?.startsWith('seller:') && cookie.length > 'seller:'.length) {
    return { role: 'seller', sellerId: cookie.slice('seller:'.length) };
  }
  return { role: 'shopper' };
}

export function serializeRole(r: DemoRole): string {
  return r.role === 'seller' ? `seller:${r.sellerId}` : r.role;
}
