export function normalizePincode(input: string): string {
  return input.replace(/\s+/g, '');
}

export function isValidPincode(input: string): boolean {
  return /^[1-9]\d{5}$/.test(normalizePincode(input));
}

export function normalizeMobile(input: string): string {
  let digits = input.replace(/[\s-]/g, '').replace(/^\+/, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

export function isValidIndianMobile(input: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeMobile(input));
}

// Format check only; the GSTIN checksum digit is not verified.
export function isValidGSTIN(input: string): boolean {
  return /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(input.trim().toUpperCase());
}
