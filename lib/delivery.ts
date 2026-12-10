import { isValidPincode, normalizePincode } from './validate';

// shortcut: demo rule, pincodes starting with 6 (Kerala and Tamil Nadu) deliver; replace with the courier's serviceability API in phase 2
const SERVICEABLE_PREFIXES = ['6'];

export type DeliveryCheck = { status: 'invalid' } | { status: 'available' | 'unavailable'; pincode: string };

export function checkDelivery(input: string): DeliveryCheck {
  if (!isValidPincode(input)) return { status: 'invalid' };
  const pincode = normalizePincode(input);
  return { status: SERVICEABLE_PREFIXES.some((p) => pincode.startsWith(p)) ? 'available' : 'unavailable', pincode };
}
