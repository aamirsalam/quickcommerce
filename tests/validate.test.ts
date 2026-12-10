import { expect, test } from 'vitest';
import { isValidGSTIN, isValidIndianMobile, isValidPincode, normalizePincode } from '@/lib/validate';

test('pincode', () => {
  expect(isValidPincode('682001')).toBe(true);
  expect(isValidPincode('68 2001')).toBe(true);
  expect(normalizePincode(' 68 2001 ')).toBe('682001');
  expect(isValidPincode('68200')).toBe(false);
  expect(isValidPincode('012345')).toBe(false);
  expect(isValidPincode('abcdef')).toBe(false);
});

test('indian mobile', () => {
  expect(isValidIndianMobile('+91 99951 10466')).toBe(true);
  expect(isValidIndianMobile('09995110466')).toBe(true);
  expect(isValidIndianMobile('919995110466')).toBe(true);
  expect(isValidIndianMobile('5995110466')).toBe(false);
  expect(isValidIndianMobile('99951')).toBe(false);
});

test('gstin', () => {
  expect(isValidGSTIN('32ABCDE1234F1Z5')).toBe(true);
  expect(isValidGSTIN('32abcde1234f1z5')).toBe(true);
  expect(isValidGSTIN('32ABCDE1234F1X5')).toBe(false);
  expect(isValidGSTIN('')).toBe(false);
});
