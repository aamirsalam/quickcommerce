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
