import type { ProductInput } from '@/lib/commerce';
import { GST_RATES, parseRupees, type GstRate } from '@/lib/format';

export const PICTURES = ['mug', 'plate', 'bowl', 'towel', 'spoon', 'tumbler', 'throw', 'cushion', 'planter', 'basket', 'candle', 'mat', 'shirt', 'tshirt', 'saree', 'scarf', 'tote', 'comb', 'soap', 'dish', 'brush', 'kulhad', 'tiffin', 'jug', 'vase', 'diya', 'bedsheet', 'rug', 'mundu', 'sandals', 'jutebag', 'bottle', 'loofah', 'kettle', 'napkins'];

/** Reads the product form. Returns field errors for things the data layer can't judge (number parsing). */
export function readProductForm(v: Record<string, string>): { input?: ProductInput; fieldErrors?: Record<string, string> } {
  const fieldErrors: Record<string, string> = {};
  const pricePaise = parseRupees(v.price ?? '');
  if (pricePaise === null || pricePaise <= 0) fieldErrors.price = 'Enter a price in rupees, like 499 or 499.50.';
  const stock = Number(v.stock);
  if (!/^\d+$/.test(v.stock ?? '')) fieldErrors.stock = 'Enter how many you have, as a whole number.';
  const gstRate = Number(v.gstRate) as GstRate;
  if (!GST_RATES.includes(gstRate)) fieldErrors.gstRate = 'Choose a GST rate.';
  const picture = PICTURES.includes(v.picture) ? v.picture : '';
  if (Object.keys(fieldErrors).length) return { fieldErrors };
  return {
    input: {
      title: v.title ?? '',
      description: v.description ?? '',
      categoryId: v.categoryId ?? '',
      pricePaise: pricePaise!,
      gstRate,
      hsn: v.hsn ?? '',
      stock,
      images: picture ? [{ src: `/img/p/${picture}.svg`, alt: v.alt?.trim() || v.title?.trim() || '' }] : [],
    },
  };
}
