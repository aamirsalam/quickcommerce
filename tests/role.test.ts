import { expect, test } from 'vitest';
import { parseRole, serializeRole } from '@/lib/role';

test('parseRole reads seller, admin and shopper', () => {
  expect(parseRole('seller:s-maker-1')).toEqual({ role: 'seller', sellerId: 's-maker-1' });
  expect(parseRole('admin')).toEqual({ role: 'admin' });
  expect(parseRole('shopper')).toEqual({ role: 'shopper' });
});

test('parseRole falls back to shopper on anything else', () => {
  expect(parseRole(undefined)).toEqual({ role: 'shopper' });
  expect(parseRole('root')).toEqual({ role: 'shopper' });
  expect(parseRole('seller:')).toEqual({ role: 'shopper' });
});

test('serializeRole round-trips', () => {
  expect(parseRole(serializeRole({ role: 'seller', sellerId: 'owner' }))).toEqual({ role: 'seller', sellerId: 'owner' });
  expect(serializeRole({ role: 'admin' })).toBe('admin');
});
