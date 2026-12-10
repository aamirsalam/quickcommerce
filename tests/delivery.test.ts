import { expect, test } from 'vitest';
import { checkDelivery } from '@/lib/delivery';

test('checkDelivery: demo region delivers, others do not, bad input is invalid', () => {
  expect(checkDelivery('682001')).toEqual({ status: 'available', pincode: '682001' });
  expect(checkDelivery(' 68 2001 ')).toEqual({ status: 'available', pincode: '682001' });
  expect(checkDelivery('110001')).toEqual({ status: 'unavailable', pincode: '110001' });
  expect(checkDelivery('68200')).toEqual({ status: 'invalid' });
  expect(checkDelivery('abcdef')).toEqual({ status: 'invalid' });
  expect(checkDelivery('')).toEqual({ status: 'invalid' });
});
