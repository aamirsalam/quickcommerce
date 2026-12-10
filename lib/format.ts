export type GstRate = 0 | 5 | 18 | 40;
export const GST_RATES: GstRate[] = [0, 5, 18, 40];

const whole = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const exact = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 });

/** Paise (integer) to "₹1,23,456" or "₹1,23,456.50". */
export function formatINR(paise: number): string {
  return paise % 100 === 0 ? whole.format(paise / 100) : exact.format(paise / 100);
}

/** GST contained in a GST-inclusive price, in paise. */
export function gstPortion(paise: number, rate: GstRate): number {
  return Math.round((paise * rate) / (100 + rate));
}

/** "₹1,299.50" → 129950 paise. Null when it isn't a plain rupee amount with at most 2 decimals. */
export function parseRupees(input: string): number | null {
  const clean = input.replace(/[₹,\s]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  const [whole, frac = ''] = clean.split('.');
  return Number(whole) * 100 + Number(frac.padEnd(2, '0'));
}

export const paiseToRupeesInput = (paise: number) => (paise % 100 === 0 ? String(paise / 100) : (paise / 100).toFixed(2));
