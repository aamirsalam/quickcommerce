import { expect, test } from 'vitest';
import { formatINR, gstPortion } from '@/lib/format';

test('formatINR uses Indian grouping and drops .00', () => {
  expect(formatINR(129900)).toBe('₹1,299');
  expect(formatINR(12345650)).toBe('₹1,23,456.50');
  expect(formatINR(0)).toBe('₹0');
});

test('gstPortion extracts GST from an inclusive price', () => {
  expect(gstPortion(118000, 18)).toBe(18000);
  expect(gstPortion(105000, 5)).toBe(5000);
  expect(gstPortion(50000, 0)).toBe(0);
});

test('parseRupees turns typed rupees into paise', async () => {
  const { parseRupees } = await import('@/lib/format');
  expect(parseRupees('1299')).toBe(129900);
  expect(parseRupees('1,299.5')).toBe(129950);
  expect(parseRupees('₹ 349')).toBe(34900);
  expect(parseRupees('0.10')).toBe(10);
  expect(parseRupees('')).toBeNull();
  expect(parseRupees('abc')).toBeNull();
  expect(parseRupees('12.345')).toBeNull();
  expect(parseRupees('-5')).toBeNull();
});
